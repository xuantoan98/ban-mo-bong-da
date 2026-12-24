"""Cú sút khớp bằng HAI máy quay: góc rộng (127-139) và góc quay lại từ trên cao (408-416). Ghi shot.json."""
from flight import *
Q2={408:dict(flag=(465,211),paF0=(337,315),gaF0=(192,439),gaF=(1088,441),postF=(90,518)),
 410:dict(flag=(639,216),paF0=(518,321),gaF0=(372,444),gaF=(1256,446),postF=(272,526),postN=(85,665)),412:dict(flag=(796,228),paF0=(668,332),gaF0=(523,460),postF=(422,544),postN=(245,689)),
 414:dict(flag=(971,251),paF0=(843,358),gaF0=(700,482),postF=(595,563),postN=(414,712),topF=(595,115),topN=(414,183)),416:dict(flag=(1084,267),paF0=(955,374),gaF0=(806,499),postF=(693,580),topF=(693,115),postN=(514,717),topN=(514,180))}
BALL2={408:(740,313),410:(729,311),412:(704,322),414:(634,345),416:(550,372)}
def cam2():
    best=None; ns=list(Q2)
    for x in (15,35,60):
        for y in (-5,15,30):
            x0=[x,y,12]+[a for n in ns for a in (np.arctan2(-y,-15-x)%(2*np.pi),-.2,0,3)]
            g=lambda q: np.concatenate([(proj(q[:3],q[3+4*i:7+4*i],[N[k] for k in Q2[n]])-1.5*np.array(list(Q2[n].values()))).ravel() for i,n in enumerate(ns)]+[5*q[5::4]])
            try: s=least_squares(g,x0,x_scale=[10,10,5]+[.1,.1,.05,.5]*len(ns),loss='soft_l1',f_scale=3,max_nfev=400)
            except Exception: continue
            if best is None or s.cost<best[0]: best=(s.cost,s.x,g(s.x))
    return best[1][:3],{n:best[1][3+4*i:7+4*i] for i,n in enumerate(ns)},best[2]
def joint(cd=.2,dt=0.,off=True):
    D=S15(SHOT); ns=sorted(D); W=np.array([D[n] for n in ns]); ts=T(np.array(ns)); m2=sorted(BALL2); W2=1.5*np.array([BALL2[n] for n in m2]); t2=T(np.array(m2))-T(400)+T(126)
    p0=np.array([-8.2,8.2,.2]); al=np.concatenate([ts,t2+0]); 
    def res(u,full=False):
        a,_=fly(u[:3],u[3:6],u[6],u[7],cd,ts-u[8],1/100); b,_=fly(u[:3],u[3:6],u[6],u[7],cd,t2+u[9]-u[8],1/100)
        e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,a)])-W; f=np.array([proj(C2,K2[n],x)[0] for n,x in zip(m2,b)])-W2
        return (np.hypot(*e.T),np.hypot(*f.T)) if full else np.concatenate([e.ravel()/3,f.ravel()/6,(u[:3]-p0)/[.5,.3,.08],u[6:8]/.15,[(u[8]-T(126))/.02,u[9]/.03]])
    s=least_squares(res,[*p0,13,-20,4,0,0,T(126),0],loss='soft_l1',max_nfev=200); return s.x,res(s.x,True),s.cost
if __name__=='__main__':
    C2,K2,e=cam2(); print('máy 2',C2.round(1),'sai số TB px %.1f max %.1f'%(np.abs(e).mean(),np.abs(e).max()))
    for cd in (.18,.25):
        u,(a,b),c=joint(cd); v=np.linalg.norm(u[3:6]); q=np.arange(0,.7,.005); Z,V=fly(u[:3],u[3:6],u[6],u[7],cd,q); i=int(np.argmax(Z[:,1]<0)); g=int(np.argmin(abs(Z[:,1]-1.9)))
        print('cd',cd,'từ',u[:3].round(2),'v %.0f km/h nâng %.1f°'%(v*3.6,np.degrees(np.arcsin(u[5]/v))),'cl %.2f cs %.2f'%tuple(u[6:8]),'px máy1 %.1f máy2 %.1f max %.1f'%(a.mean(),b.mean(),b.max()),'c %.1f'%c,'| qua vạch %.2f s'%q[i],Z[i].round(2),'| ngang thủ môn %.2f s'%q[g],Z[g].round(2),'lệch giờ',u[8:].round(3),'dài %.1f'%np.hypot(*(Z[i]-Z[0])[:2]))
    json.dump(dict(C2=C2.tolist(),K2={str(n):v.tolist() for n,v in K2.items()},u=joint(.2)[0].tolist()),open(R/'research/shot.json','w'))
