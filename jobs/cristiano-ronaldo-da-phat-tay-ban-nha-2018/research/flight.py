"""Quả bóng trong góc rộng (tâm vệt mờ, tọa độ 1280x720) và mô hình bay. Nguồn 50 hình/giây lấy mẫu về 30: bước lặp 0,04-0,04-0,02 giây, nên thời gian từng khung tính theo TT."""
from camera import *
AB={100:(331.5,494),101:(393,468),102:(437.5,450),103:(456.5,442.5),104:(498,426),105:(537.5,412.5),106:(555,406),107:(590,394),108:(625,382.5),109:(643,377),110:(675,369),111:(706.5,361),112:(721,358),113:(748.5,353),114:(775.7,348),115:(787.5,345),116:(809,341),117:(833.7,339),118:(844,338),119:(863,336),120:(881,333),121:(891.7,332.6),122:(907.7,333),123:(924.5,333),124:(931.5,334)}
AB={n:(x*1.5,y*1.5) for n,(x,y) in AB.items()}
TT=lambda n:.1*((n-103)//3)+.04*((n-103)%3)
B0PX={30:(243.5*2,375.5*2),98:(1201.5*2-1920,375.5*2)}
KD=.5*1.2*np.pi*.11**2/.437
def fly(p,v,cl,cs,cd,ts,h=1/200):
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v): s=np.linalg.norm(v)+1e-9; e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return KD*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out)
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
if __name__=='__main__':
    for n,p in B0PX.items(): print('bóng nằm yên khung',n,gr(n,p,.11).round(2))
    p0=np.mean([gr(n,p,.11) for n,p in B0PX.items()],0); print('cách tâm khung thành %.2f m'%np.hypot(p0[0],p0[1]),'cột phải người sút %.2f'%np.hypot(p0[0]+3.66,p0[1]))
    ns=sorted(AB); t=np.array([TT(n) for n in ns]); W=np.array([AB[n] for n in ns])
    for cs in (-.3,-.2,-.1,0,.1,.2,.3):
        def g(u,full=False):
            Xs=fly(p0,u[:3],u[3],cs,.2,np.maximum(t-u[4],1e-4)); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,Xs)])-W; return (Xs,np.hypot(*e.T)) if full else np.r_[e.ravel()/2,u[3]/.3]
        s=least_squares(g,[0,-25,8,0,-.1],loss='soft_l1',x_scale=[5,5,3,.1,.05]); Xs,e=g(s.x,True); q=np.arange(.01,1.2,.01); Z=fly(p0,s.x[:3],s.x[3],cs,.2,q); i=int(np.argmax(Z[:,1]<0))
        print('cs %.1f'%cs,'%.0f km/h'%(np.linalg.norm(s.x[:3])*3.6),'cl %.2f'%s.x[3],'t0 %.3f'%s.x[4],'px %.1f max %.1f'%(e.mean(),e.max()),'cost %.1f'%s.cost,'vạch %.2f s'%q[i],Z[i].round(2),'đỉnh %.2f'%Z[:i+1,2].max(),'thẳng tới X %.1f'%(p0[0]-p0[1]*s.x[0]/s.x[1]))
