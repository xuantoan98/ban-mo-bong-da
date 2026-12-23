"""Máy quay từng khung (bám các mốc cố định), rồi khớp đường bay 3D của quả bóng với trọng lực và sức cản.
Chạy: .venv/bin/python jobs/<slug>/research/flight.py"""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
from PIL import Image
from scipy.ndimage import map_coordinates
from scipy.optimize import least_squares
R=Path(__file__).parents[1]; img=lambda n: np.asarray(Image.open(f'public/jobs/{R.name}/clip/{n:04d}.jpg').convert('L')).astype(float)
c,x,e=solve(); C=x[:3]; K={33:x[3:7],75:x[7:11]}
print('camera',C.round(1),'sai số từng mốc'); 
for i,n in enumerate(P): print(n,np.hypot(*e[26*i:26*i+26].reshape(-1,2).T).round(1))
def track(a,b):
    """bám từ khung a tới b, mẫu lấy lại từ khung trước nên zoom nhỏ không ảnh hưởng"""
    v=K[a].copy(); st=1 if b>a else -1; I=img(a); out={a:v}
    for n in range(a+st,b+st,st):
        N=img(n); q0=proj(C,v,W3); prevd=np.zeros(2); A=[];B=[]
        for p in q0:
            h=22;s=20
            if not(h+s<p[0]<1919-h-s and h+s<p[1]<1079-h-s) or (p[0]<250 and p[1]<240): continue
            xi,yi=int(p[0]),int(p[1]); t=I[yi-h:yi+h,xi-h:xi+h]; t=(t-t.mean())/(t.std()+1e-6); w=N[yi-h-s:yi+h+s,xi-h-s:xi+h+s]; best=(-1,0,0)
            sv=np.lib.stride_tricks.sliding_window_view(w,(2*h,2*h)); m=sv.mean((2,3)); sd=sv.std((2,3)); cc=(np.einsum('ijkl,kl->ij',sv,t)/(4*h*h))/(sd+1e-6)
            i,j=np.unravel_index(cc.argmax(),cc.shape)
            if cc[i,j]>.7: A.append(np.array([j-s,i-s])); B.append((p,cc[i,j]))
        D=np.array(A,float); Q=np.array([b[0] for b in B])
        # giữ mốc theo khung trước: tọa độ thế giới của mốc suy từ tia nhìn
        ry=[ray(C,v,q) for q in Q]; X=np.array([C+50*r for r in ry])
        g=lambda u: (proj(C,np.r_[u[:2],v[2],u[2]],X)-Q-D).ravel()
        r=least_squares(g,[v[0],v[1],v[3]],x_scale=[.01,.01,.1],loss='soft_l1'); v=np.array([r.x[0],r.x[1],v[2],r.x[2]]); out[n]=v; I=N
    return out
F=track(75,33); G=track(75,88); 
print('lệch dồn ở khung 33:',(F[33]-K[33]).round(4))
d=F[33]-K[33]; cam={n:F[n]-d*(75-n)/42 for n in F}; cam.update({n:G[n] for n in G if n>75})
b={int(k):v for k,v in json.load(open(R/'remotion/ball.json'))['ball'].items()}
raw=[n for n in list(range(35,49))+list(range(68,76))]
g0=np.array([0,0,-9.81])
def sim(p,v,N,k,sub=8,fps=25):
    o=[p.copy()];h=1/fps/sub
    for _ in range(N):
        for _ in range(sub):
            a=g0-k*np.linalg.norm(v)*v; v=v+a*h; p=p+v*h
        o.append(p.copy())
    return np.array(o)
def fitball(k,a=35,z=75):
    def res(u):
        o=sim(u[:3],u[3:],z-a,k); return np.concatenate([(proj(C,cam[n],o[n-a])[0]-b[n]) for n in raw if a<=n<=z])
    best=min((least_squares(res,[-13+dx,16,1,8,-3,8],loss='soft_l1',f_scale=3) for dx in (-3,0,3)),key=lambda r:r.cost)
    return best.x,np.abs(res(best.x)).mean(),sim(best.x[:3],best.x[3:],z-a,k)
for k in (0,.006,.012,.018):
    u,er,o=fitball(k); v=np.diff(o[-3:],axis=0).mean(0)*25
    print(f'cản {k}: sai số {er:.1f}px | gốc {u[:3].round(1)} vận tốc {u[3:].round(1)} = {np.linalg.norm(u[3:])*3.6:.0f} km/h | đỉnh {o[:,2].max():.1f} m khung {35+o[:,2].argmax()} | chạm {o[-1].round(2)} rơi {v.round(1)} = {np.linalg.norm(v)*3.6:.0f} km/h')
def ground(n,p,z=0):
    r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
def goal(n,p,y=0):
    r=ray(C,cam[n],p); return C+r*(y-C[1])/r[1]
for n in (83,84,85,86,87): print('bóng trên mặt phẳng cầu môn',n,goal(n,b[n]).round(2))
print('chân Rooney khung 33',ground(33,(636,345)).round(1),'Kompany',ground(33,(722,358)).round(1),'Hart',ground(33,(1320,303)).round(1),'Nani',ground(33,(1356,765)).round(1))
print('khung 75: Hart',ground(75,(1388,368)).round(1),'Richards?',ground(75,(790,370)).round(1),'Kompany',ground(75,(1025,415)).round(1),'dưới Rooney',ground(75,(830,372)).round(1))
json.dump({str(n):list(map(float,cam[n])) for n in cam},open(R/'research/cam.json','w'))
