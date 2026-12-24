"""Khớp đường chuyền, hai chạm và cú sút từ góc rộng (khung 0-141). Chạy sau camera.py; geo.py dùng lại.
Nguồn 50 hình/giây rút xuống 30 theo nhịp 2-2-1 (đo từ độ trôi của nền): khung 3m, 3m+1, 3m+2 là khung nguồn 5m, 5m+1, 5m+3."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
T=lambda n: (5*(np.asarray(n)//3)+np.array([0,1,3])[np.asarray(n)%3])/50
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
PASS={12:(895.5,398.5),14:(853.5,379.5),16:(812,361.5),18:(762,340.5),20:(728,326.5),22:(697.5,314),24:(662,301.5),26:(640.5,293),28:(623,287),30:(606,282),32:(598,278),34:(592,277),36:(590,276),38:(590,276),40:(593,276),42:(599,278),44:(605,280),46:(612,283),48:(624,287),50:(633,291),52:(644,294),54:(660,299),56:(671,303.5),58:(686,307.5),60:(706,313.5),62:(721.5,317),64:(734.5,320.7),66:(748.5,327.5),68:(755.5,333.8)}
CTRL={74:(767,355),76:(768,354.7),78:(769,355)}
ROLL={94:(758,364.4),96:(757.7,364.7),98:(761,361),100:(763,358.7),102:(764.8,359.6),104:(763,361),106:(762,362),108:(761,359),110:(760,356.5),112:(759.6,356),114:(760,355),116:(761,356),118:(763,354),120:(764,351.5),122:(763,350.5),124:(765.8,348.7)}
SHOT={127:(718.5,333.5),128:(682,327),129:(642,319),130:(622,315.5),131:(583.5,310),132:(544.5,306),133:(524,304),134:(484,302),135:(445.5,300.5),136:(427,299.5),137:(388.5,300),138:(349.5,299),139:(330.5,299.5)}
S15=lambda d:{n:np.array(p)*1.5 for n,p in d.items()}
def gr(n,p,z=0): r=ray(C,cam[n],np.array(p)*1.5); return C+r*(z-C[2])/r[2]
Kd=.5*1.2*np.pi*.11**2/.43
def fly(p,v,cl,cs,cd,ts,h=1/200):
    """Đường bay với cản khí cd, lực nâng cl, lực ngang cs."""
    p,v=np.array(p,float),np.array(v,float); out=[]; V=[]; t=0
    def acc(v):
        s=np.linalg.norm(v)+1e-9; e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return Kd*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy()); V.append(v.copy())
    return np.array(out),np.array(V)
def fit(D,p0,sp,v0,cd,t0,free=True,wl=.3):
    D=S15(D); ns=sorted(D); W=np.array([D[n] for n in ns]); ts=T(np.array(ns)); p0=np.array(p0,float); sp=np.array(sp)
    def res(u,full=False):
        X,_=fly(u[:3],u[3:6],u[6] if free else 0,u[7] if free else 0,cd,ts-u[8],1/100); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
        return (X,np.hypot(*e.T)) if full else np.concatenate([e.ravel()/3,(u[:3]-p0)/sp,u[6:8]/wl,[(u[8]-t0)/.02]])
    s=least_squares(res,[*p0,*v0,0,0,t0],loss='soft_l1',max_nfev=200); X,e=res(s.x,True); return s.x,X,e,s.cost
if __name__=='__main__':
    k=gr(10,(952,431)); print('chỗ chuyền',k.round(2)); 
    for cd in (.2,.25,.3):
        u,X,e,c=fit(PASS,[k[0],k[1],.11],[.4,.4,.05],[-12,-15,12],cd,float(T(10))+.02); q,V=fly(u[:3],u[3:6],u[6],u[7],cd,[float(T(n))-u[8] for n in (68,70,71,72,73)]); v=np.linalg.norm(u[3:6])
        Z,_=fly(u[:3],u[3:6],u[6],u[7],cd,np.arange(0,2.4,.02)); print('CHUYỀN cd',cd,'v %.0f km/h'%(v*3.6),'nâng %.0f°'%np.degrees(np.arcsin(u[5]/v)),'cl %.2f cs %.2f'%(u[6],u[7]),'px %.1f max %.1f'%(e.mean(),e.max()),'c %.1f'%c,'đỉnh %.1f m'%Z[:,2].max(),'\n  tại 68,70,71,72,73',q.round(2).tolist(),'v lúc 72 %.1f m/s'%np.linalg.norm(V[3]),V[3].round(1),'bay %.2f s'%(float(T(72))-u[8]))
    b={n:gr(n,p,.11)[:2].round(2) for n,p in ROLL.items()}; print('lăn',{n:v.tolist() for n,v in b.items()})
    p0=gr(126,(745,346),.15); print('điểm sút ước',p0.round(2),gr(124,ROLL[124],.11).round(2))
    for cd in (.2,.25):
        for sx in (.25,1.):
            u,X,e,c=fit(SHOT,p0,[sx,.25,.08],[2,-22,3],cd,float(T(126))-.0,wl=.15); v=np.linalg.norm(u[3:6]); q=np.arange(0,.9,.005); Z,V=fly(u[:3],u[3:6],u[6],u[7],cd,q); i=int(np.argmax(Z[:,1]<0)); print('SÚT cd',cd,sx,'từ',u[:3].round(2),'v %.0f km/h'%(v*3.6),'nâng %.1f'%np.degrees(np.arcsin(u[5]/v)),'cl %.2f cs %.2f'%(u[6],u[7]),'px %.1f max %.1f'%(e.mean(),e.max()),'c %.1f'%c,'qua vạch %.2f s'%q[i],Z[i].round(2),'t0 %.3f'%u[8])
