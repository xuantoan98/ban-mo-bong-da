"""Khớp đường bay của bóng từ góc rộng bằng mô hình cản khí và lực xoáy. Ghi shot.json. Chạy sau camera.py.
Nguồn 25 hình/giây, bản clip 30 (khung n chia 6 dư 1 là khung lặp): thời gian thật = k(n)/25."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
k=lambda n: n-np.floor((np.asarray(n)+5)/6); T=lambda n: k(n)/25
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
B={102:(814,331),104:(792,322),105:(768,311),106:(743,304),108:(695,287),110:(673,279),111:(652,273),112:(633,268),114:(600,258),116:(585,254),117:(570,250),118:(558,247),120:(534,241),122:(523,239),123:(512,239),124:(500,237),126:(480,238),128:(470,239),129:(459,241),130:(449,243),132:(428,249),134:(417,251),135:(406,257)}
B={n:np.array(p)*1.5 for n,p in B.items()}
def gr(n,p,z=0): r=ray(C,cam[n],np.array(p)*1.5); return C+r*(z-C[2])/r[2]
Kd=.5*1.2*np.pi*.11**2/.43
def fly(p,v,cl,cs,cd,ts,h=1/240):
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v):
        s=np.linalg.norm(v); e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return Kd*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out),v
T0=float(T(103))+.01
def fit(cd=.22,side=True,p0=None,end=None,wl=.3,drop=()):
    ns=[n for n in B if n>=104 and n not in drop]; ts=T(np.array(ns)); W=np.array([B[n] for n in ns])
    def res(u,full=False):
        X,_=fly(u[:3],u[3:6],u[6],u[7] if side else 0,cd,ts-u[8],1/120); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
        if full: return X,np.hypot(*e.T)
        r=[e.ravel()/3,(u[:3]-p0)/[.4,.4,.05],u[6:8]/wl,[(u[8]-T0)/.012]]
        if end is not None:                                    # ràng buộc điểm qua vạch cầu môn (X, Z) đọc từ góc sau lưng
            Q,_=fly(u[:3],u[3:6],u[6],u[7] if side else 0,cd,np.arange(.6,1.6,.02),1/120); i=int(np.argmax(Q[:,1]<0)); f=Q[i-1,1]/(Q[i-1,1]-Q[i,1]) if i else 0; q=Q[i-1]+(Q[i]-Q[i-1])*f; r.append((q[[0,2]]-end)/[.3,.15])
        return np.concatenate(r)
    s=least_squares(res,[*p0,18,-18,8,0,0,T0],loss='soft_l1',max_nfev=120); X,e=res(s.x,True); return s.x,X,e,s.cost
def line_x(u,cd,side=True):
    q=np.arange(0,1.8,.004); Z,_=fly(u[:3],u[3:6],u[6],u[7] if side else 0,cd,q); i=int(np.argmax(Z[:,1]<0)); return q[i],Z[i],Z[:i+1]
if __name__=='__main__':
    for n,d in P.items():
        e=proj(C,cam[n],[N[k] for k in d])-np.array(list(d.values())); print(n,{k:tuple(v.round(0).astype(int)) for k,v in zip(d,e) if np.hypot(*v)>6})
    print('máy quay',C.round(1)); foot=gr(102,(828,333)); ball=gr(102,(814,336)); print('chân trụ',foot[:2].round(2),'bóng',ball[:2].round(2),'cách tâm khung thành %.1f'%np.hypot(*ball[:2]))
    p0=np.array([ball[0],ball[1],.11])
    for nm,kw in (('không lực ngang',dict(side=False)),('có lực ngang',{})):
        for cd in (.18,.25):
            u,X,e,c=fit(cd,p0=p0,**kw); t,z,_=line_x(u,cd,kw.get('side',True)); v=u[3:6]; print(nm,'cd',cd,'v %.0f km/h'%(np.linalg.norm(v)*3.6),'nâng %.1f°'%np.degrees(np.arcsin(v[2]/np.linalg.norm(v))),'cl %.2f cs %.2f'%(u[6],u[7]),'px TB %.1f max %.1f'%(e.mean(),e.max()),'chi phí %.1f'%c,'qua vạch %.2f s'%t,z.round(2),'hướng thẳng tới X=%.1f'%(u[0]-u[3]/u[4]*u[1]))
