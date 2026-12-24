"""Dựng lại máy quay toàn cảnh (khung 24-169) từ vạch sân và khung thành theo luật, dùng để đo mét từ footage. Ghi cam.json.
Trục: X dọc vạch cầu môn (âm về phía máy quay, tức bên phải của người sút), Y từ cầu môn ra sân, Z lên trời. Đơn vị mét. Sân 105 x 68 m.
Chạy từ gốc dự án: .venv/bin/python jobs/<slug>/research/camera.py"""
import json,numpy as np
from pathlib import Path
from PIL import Image
from scipy.optimize import least_squares
R=Path(__file__).resolve().parents[1]; CLIP=f'public/jobs/{R.name}/clip/'
N=dict(flag=(34,0,0),paF=(20.16,16.5,0),paF0=(20.16,0,0),gaF0=(9.16,0,0),gaF=(9.16,5.5,0),postF=(3.72,0,0),topF=(3.72,0,2.44),postN=(-3.72,0,0),topN=(-3.72,0,2.44),gaN=(-9.16,5.5,0),gaN0=(-9.16,0,0),paN=(-20.16,16.5,0),dN=(-7.31,16.5,0),dF=(7.31,16.5,0))
P110=dict(flag=(659,465),paF=(234,565),paF0=(950,521),gaF0=(1238,574),gaF=(1000,591),postF=(1403,605),topF=(1403,473),postN=(1661,653),topN=(1664,505),gaN=(1605,716),gaN0=(1875,693),paN=(1461,897),dN=(935,752),dF=(515,638))
def basis(pan,tilt,roll):
    f=np.array([np.cos(tilt)*np.cos(pan),np.cos(tilt)*np.sin(pan),np.sin(tilt)]); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    c,s=np.cos(roll),np.sin(roll); return c*r+s*u,-s*r+c*u,f
def proj(C,v,X):
    r,u,f=basis(*v[:3]); D=np.atleast_2d(X)-C; z=D@f; return np.c_[960+v[3]*1000*(D@r)/z,540-v[3]*1000*(D@u)/z]
def ray(C,v,p):
    r,u,f=basis(*v[:3]); q=f+(p[0]-960)/(v[3]*1000)*r+(540-p[1])/(v[3]*1000)*u; return q/np.linalg.norm(q)
def gauss(drop=()):
    Q={k:q for k,q in P110.items() if k not in drop}; A=np.array([N[k] for k in Q],float); B=np.array(list(Q.values()),float); best=None
    for y in (20,40,60):
        for f in (2.,3.5):
            s=least_squares(lambda x:(proj(x[:3],x[3:],A)-B).ravel(),[-90,y,25,np.radians(-10),np.radians(-12),0,f],x_scale=[10,10,5,.1,.1,.05,.5],loss='soft_l1',f_scale=2,max_nfev=2000)
            if best is None or s.cost<best.cost: best=s
    return best.x,(proj(best.x[:3],best.x[3:],A)-B),list(Q)
seg=lambda a,b,n=60:[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,0) for i in range(n+1)]
arc=lambda cy,a,b,n=60:[(9.15*np.sin(t),cy+9.15*np.cos(t),0) for t in np.linspace(a,b,n)]
L=[seg((-34,0),(34,0),200),seg((34,0),(34,52),150),seg((-20.16,0),(-20.16,16.5)),seg((20.16,0),(20.16,16.5)),seg((-20.16,16.5),(20.16,16.5),160),seg((-9.16,0),(-9.16,5.5),25),seg((9.16,0),(9.16,5.5),25),seg((-9.16,5.5),(9.16,5.5),80),arc(11,-.92,.92,90)]
X=np.array([p for l in L for p in l[:-1]]); T=np.array([np.subtract(l[i+1],l[i]) for l in L for i in range(len(l)-1)])
def match(n,C,v,h):
    im=match.c.get(n)
    if im is None:
        a=np.asarray(Image.open(f'{CLIP}{n:04d}.jpg').resize((1920,1080))).astype(float); im=match.c[n]=(a.min(2),(a[...,1]>a[...,0]+8)&(a[...,1]>a[...,2]+25))
    w,g0=im; p=proj(C,v,X); q=proj(C,v,X+.2*T/np.linalg.norm(T,axis=1)[:,None]); d=q-p; ln=np.hypot(*d.T); m=np.c_[-d[:,1],d[:,0]]/ln[:,None]
    ok=(p[:,0]>20)&(p[:,0]<1900)&(p[:,1]>185)&(p[:,1]<1050); I=np.where(ok)[0]; o=np.arange(-h,h+1); xy=p[I,None]+m[I,None]*o[None,:,None]; xi=xy.round().astype(int); s=w[xi[...,1],xi[...,0]]; g=g0[xi[...,1],xi[...,0]].mean(1)
    j=s.argmax(1); peak=s.max(1)-np.median(s,1); keep=(peak>22)&(g>.45)&(j>0)&(j<2*h); I=I[keep]; return I,p[I]+m[I]*o[j[keep]][:,None],m[I]
match.c={}
def refine(n,C,v,hs=(12,7,4)):
    for h in hs:
        I,tg,mm=match(n,C,v,h); v=least_squares(lambda u:((proj(C,u,X[I])-tg)*mm).sum(1),v,x_scale=[.01,.01,.005,.1],loss='soft_l1',f_scale=1.5).x
    e=((proj(C,v,X[I])-tg)*mm).sum(1); return v,float(np.median(abs(e))),len(I)
def track(C,v0,a=110,lo=24,hi=169):
    cam={}
    for st in (1,-1):
        v,pv=v0.copy(),None
        for n in range(a,(hi if st>0 else lo)+st,st):
            g=v if pv is None else v+(v-pv); nv,er,k=refine(n,C,g); pv,v=(v if n!=a else None),nv; cam[n]=(nv,er,k)
    return cam
if __name__=='__main__':
    x,e,ks=gauss(); print('điểm đặt tay: sai số TB %.1f px'%np.abs(e).mean(),'máy quay',x[:3].round(1),'f',x[6].round(2))
    for d in ('paN','gaN','dN'): y,_,_=gauss((d,)); r=ray(y[:3],y[3:],P110[d]); print('  bỏ',d,'đoán lại',(y[:3]-r*y[2]/r[2])[:2].round(2),'thật',N[d][:2])
    C,v=x[:3],x[3:]; ns=[40,80,110,122,135,150,165]
    for it in range(3):   # giải chung vị trí máy quay từ nhiều khung
        cam=track(C,refine(110,C,v)[0]); M={n:match(n,C,cam[n][0],5) for n in ns}
        A=np.array([N[k] for k in ks],float); B=np.array([P110[k] for k in ks],float); i0=ns.index(110)
        def res(u):
            o=[((proj(u[:3],u[3+4*i:7+4*i],X[M[n][0]])-M[n][1])*M[n][2]).sum(1) for i,n in enumerate(ns)]; o.append((proj(u[:3],u[3+4*i0:7+4*i0],A)-B).ravel()); return np.concatenate(o)
        s=least_squares(res,np.r_[C,np.concatenate([cam[n][0] for n in ns])],x_scale=[1,1,1]+[.01,.01,.005,.1]*len(ns),loss='soft_l1',f_scale=1.5); C=s.x[:3]; v=s.x[3+4*i0:7+4*i0]; print('vòng',it,'máy quay',C.round(2))
    cam=track(C,refine(110,C,v)[0]); er=[c[1] for c in cam.values()]; s=sorted(cam)
    print('khung',s[0],s[-1],'sai số trung vị %.2f xấu nhất %.2f px, ít điểm nhất %d'%(np.median(er),max(er),min(c[2] for c in cam.values())))
    for k in ('postF','topF','postN','topN'): print(k,(proj(C,cam[110][0],N[k])[0]-P110[k]).round(1))
    json.dump({'C':C.tolist(),'cam':{n:cam[n][0].tolist() for n in s}},open(R/'research/cam.json','w'))
