"""Dựng lại máy quay toàn cảnh (khung 150-300) từ vạch sân và khung thành theo luật, dùng để đo mét từ footage. Ghi cam.json.
Trục: X dọc vạch cầu môn (dương về phía máy quay, phía Blind), Y từ cầu môn ra sân, Z lên trời. Đơn vị mét. Sân 105 x 68 m.
Chạy từ gốc dự án: .venv/bin/python jobs/<slug>/research/camera.py"""
import json,numpy as np
from pathlib import Path
from PIL import Image
from scipy.optimize import least_squares
R=Path(__file__).resolve().parents[1]; CLIP=f'public/jobs/{R.name}/clip/'
N=dict(flag=(-34,0,0),paF0=(-20.16,0,0),paF=(-20.16,16.5,0),gaF0=(-9.16,0,0),gaF=(-9.16,5.5,0),postF=(-3.72,0,0),topF=(-3.72,0,2.44),postN=(3.72,0,0),topN=(3.72,0,2.44),gaN0=(9.16,0,0),gaN=(9.16,5.5,0),paN0=(20.16,0,0),paN=(20.16,16.5,0),
  dF=(-7.31,16.5,0),dN=(7.31,16.5,0),spot=(0,11,0),haF=(-34,52.5,0),haN=(34,52.5,0),cen=(0,52.5,0),ciF=(-9.15,52.5,0),ciN=(9.15,52.5,0))
P={164:dict(haF=(1366,268),haN=(1347,991),cen=(1357,480),ciF=(1362,407),ciN=(1352,571),paF=(296,311),dF=(146,388)),
  200:dict(flag=(553,375),paF0=(368,436),paF=(853,463),gaF0=(185,497),gaF=(357,509),dF=(692,542),dN=(457,660),paN=(160,808),spot=(384,584),postF=(76,530),topF=(70,444)),
  240:dict(flag=(1163,347),paF0=(935,421),paF=(1557,470),gaF0=(718,493),gaF=(917,512),postF=(586,531),topF=(586,421),postN=(391,595),topN=(388,474),gaN0=(232,647),gaN=(469,674),paN=(668,880),dF=(1340,568),dN=(1033,709),spot=(948,609)),
  272:dict(flag=(1734,367),paF0=(1437,458),gaF0=(1157,543),gaF=(1412,572),postF=(1001,590),topF=(1001,452),postN=(765,661),topN=(765,516),gaN0=(578,722),gaN=(858,760),paN0=(104,868),paN=(1097,1021),dN=(1559,822))}
def basis(pan,tilt,roll):
    f=np.array([np.cos(tilt)*np.cos(pan),np.cos(tilt)*np.sin(pan),np.sin(tilt)]); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    c,s=np.cos(roll),np.sin(roll); return c*r+s*u,-s*r+c*u,f
def proj(C,v,X):
    r,u,f=basis(*v[:3]); D=np.atleast_2d(X)-C; z=D@f; return np.c_[960+v[3]*1000*(D@r)/z,540-v[3]*1000*(D@u)/z]
def ray(C,v,p):
    r,u,f=basis(*v[:3]); q=f+(p[0]-960)/(v[3]*1000)*r+(540-p[1])/(v[3]*1000)*u; return q/np.linalg.norm(q)
def solve(P=P,drop=()):
    best=None; Q={n:{k:q for k,q in d.items() if k not in drop} for n,d in P.items()}
    for y in (40,52,65):
        x0=[90,y,25]+[a for n in Q for a in (np.radians(180+(8 if n==164 else 25)),np.radians(-14),0,2.2)]
        g=lambda q: np.concatenate([(proj(q[:3],q[3+4*i:7+4*i],[N[k] for k in Q[n]])-np.array(list(Q[n].values()))).ravel() for i,n in enumerate(Q)])
        s=least_squares(g,x0,x_scale=[10,10,5]+[.1,.1,.05,.5]*len(Q),loss='soft_l1',f_scale=2,max_nfev=800)
        if best is None or s.cost<best[0]: best=(s.cost,s.x,g(s.x))
    return best
seg=lambda a,b,n=60:[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,0) for i in range(n+1)]
arc=lambda cy,a,b,n=60:[(9.15*np.sin(t),cy+9.15*np.cos(t),0) for t in np.linspace(a,b,n)]
L=[seg((-34,0),(34,0),140),seg((-34,0),(-34,75),150),seg((34,30),(34,75),90),seg((-34,52.5),(34,52.5),140),seg((-20.16,0),(-20.16,16.5)),seg((20.16,0),(20.16,16.5)),seg((-20.16,16.5),(20.16,16.5),120),seg((-9.16,0),(-9.16,5.5),25),seg((9.16,0),(9.16,5.5),25),seg((-9.16,5.5),(9.16,5.5)),arc(52.5,0,2*np.pi,160),arc(11,-.92,.92,60)]
X=np.array([p for l in L for p in l[:-1]]); T=np.array([np.subtract(l[i+1],l[i]) for l in L for i in range(len(l)-1)])
def refine(n,C,v):
    """Kéo máy quay về đúng vạch trắng trong khung n: với mỗi điểm trên vạch, tìm đỉnh sáng theo pháp tuyến."""
    im=np.asarray(Image.open(f'{CLIP}{n:04d}.jpg')).astype(float); w=im.min(2); green=(im[...,1]>im[...,0]+8)&(im[...,1]>im[...,2]+25)
    for h in (14,8,5):
        p=proj(C,v,X); q=proj(C,v,X+.2*T/np.linalg.norm(T,axis=1)[:,None]); d=q-p; ln=np.hypot(*d.T); m=np.c_[-d[:,1],d[:,0]]/ln[:,None]
        ok=(p[:,0]>25)&(p[:,0]<1895)&(p[:,1]>25)&(p[:,1]<1055); I=np.where(ok)[0]; o=np.arange(-h,h+1); xy=p[I,None]+m[I,None]*o[None,:,None]; xi=xy.round().astype(int); s=w[xi[...,1],xi[...,0]]; g=green[xi[...,1],xi[...,0]].mean(1)
        j=s.argmax(1); peak=s.max(1)-np.median(s,1); keep=(peak>28)&(g>.45)&(j>0)&(j<2*h); I=I[keep]; off=o[j[keep]]
        tg=p[I]+m[I]*off[:,None]; mm=m[I]
        r=least_squares(lambda u:((proj(C,u,X[I])-tg)*mm).sum(1),v,x_scale=[.01,.01,.005,.1],loss='soft_l1',f_scale=1.5); v=r.x
    e=((proj(C,v,X[I])-tg)*mm).sum(1); return v,float(np.median(abs(e))),len(I)
if __name__=='__main__':
    c,x,e=solve(); C=x[:3]; print('sai số TB (px)',np.abs(e).mean().round(2),'lớn nhất',np.abs(e).max().round(1),'| máy quay',C.round(1))
    y=solve(drop=('spot',))[1]
    for i,n in enumerate(P):
        if 'spot' in P[n]: r=ray(y[:3],y[3+4*i:7+4*i],P[n]['spot']); print('bỏ chấm phạt đền rồi đoán lại, khung',n,(y[:3]-r*y[2]/r[2])[:2].round(2))
    K={n:x[3+4*i:7+4*i] for i,n in enumerate(P)}; cam={}; bad=[]
    for a in P:
        for st in (1,-1):
            v=K[a].copy(); pv=None
            others=[k for k in P if (k-a)*st>0]; stop=((a+min(others,key=lambda k:abs(k-a)))//2) if others else (316 if st>0 else 140)
            for n in range(a,stop+st,st):
                g=v if pv is None else v+(v-pv)*(n!=a+0); nv,er,k=refine(n,C,g); pv,v=(v if n!=a else None),nv
                if n not in cam: cam[n]=(nv.tolist(),er,k)
    er=[cam[n][1] for n in cam]; print('khung',min(cam),max(cam),'sai số trung vị',np.median(er).round(2),'xấu nhất',max(er),'ít điểm nhất',min(cam[n][2] for n in cam))
    s=sorted(cam); J=np.abs(np.diff([cam[n][0] for n in s],n=2,axis=0)); print('giật nhất',[(s[i+1],J[i].round(4).tolist()) for i in np.argsort(-J[:,0])[:4]])
    json.dump({'C':C.tolist(),'cam':{n:cam[n][0] for n in s}},open(R/'research/cam.json','w'))
