"""Vị trí người, đường bóng (mét) từ góc rộng khung 45-176. Ghi remotion/geo.json. Chạy sau camera.py.
Nguồn 50 nửa-hình/giây lấy mẫu về 30: bước không đều nhưng thời gian trung bình đúng; mốc mỗi khung lệch tới 0,01 giây."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
def pl(n,p,y=0): r=ray(C,cam[n],p); return C+r*(y-C[1])/r[1]
GB={48:(237,703),60:(277,700),66:(344,692),70:(370,692),76:(380,692),80:(377,693),84:(368,693),88:(366,696),90:(359,699)}   # tâm bóng trên cỏ
AB={93:(438,618),94:(452,602),95:(482,573),96:(504,544),97:(516,531),98:(536,506),99:(553,485),100:(561,475),101:(578,455),102:(589,436),103:(593,429),104:(609,414),105:(618,401),106:(623,395),107:(631,387),108:(638,378),109:(642,376),110:(649,371),111:(655,367),112:(658,365),113:(663,362),114:(668,361)}
PX=dict(kroos={48:(166,714),66:(163,715),76:(180,710),84:(306,699),88:(348,702),112:(100,745)},reus={48:(438,699),88:(425,704),112:(272,760)},
 durmaz={48:(454,592),72:(450,583),80:(430,597),90:(436,632),97:(415,640),112:(343,674)},larsson={48:(495,600),72:(505,598),80:(505,612),90:(464,641),97:(446,646),112:(398,711)},
 olsen={48:(716,484),72:(714,484),88:(690,492),99:(622,503)},lustig={48:(755,538),72:(752,538),88:(720,546),112:(588,585)})
if __name__=='__main__':
    ball={n:gr(n,p,.11) for n,p in GB.items()}; [print('bóng',n,b[:2].round(2)) for n,b in ball.items()]
    who={w:{n:gr(n,p)[:2] for n,p in d.items()} for w,d in PX.items()}
    for w,d in who.items(): print(w,{n:v.round(2).tolist() for n,v in d.items()})
    def ang(b): a=np.array([3.66,0])-b[:2]; c=np.array([-3.66,0])-b[:2]; return np.degrees(abs(np.arctan2(a[1],a[0])-np.arctan2(c[1],c[0])))
    for n in (48,88): b=ball[n][:2]; print(n,'góc nhìn khung thành %.2f'%ang(b),'cách cột gần %.2f cột xa %.2f tâm %.2f'%tuple(np.hypot(*(b-[x,0])) for x in (3.66,-3.66,0)),'chếch so với trục %.1f'%np.degrees(np.arctan2(b[0],b[1])))
    b0,b1=ball[48][:2],ball[88][:2]; print('bóng dời',(b1-b0).round(2),'%.2f m'%np.hypot(*(b1-b0)))
    def goalx(b,p): return p[0]+(b[0]-p[0])*(0-p[1])/(b[1]-p[1]) if abs(b[1]-p[1])>1e-6 else np.nan
    for nm,b,n in (('bóng cũ, rào lúc 48',b0,48),('bóng cũ, rào lúc 72',b0,72),('bóng mới, rào 72',b1,72),('bóng mới, rào lúc 90',b1,90)):
        for w in ('durmaz','larsson'):
            p=who[w][n]; u=(p-b)/np.hypot(*(p-b)); v=np.array([-u[1],u[0]]); e=[goalx(b,p+v*s) for s in (-.27,.27)]; print(nm,w,'cách bóng %.2f'%np.hypot(*(p-b)),'che khung thành X từ',np.round(e,2))
    for n in (112,113,114): print('mặt phẳng vạch vôi, khung',n,pl(n,AB[n]).round(2),'tay Olsen')
    # quỹ đạo
    Kd=.5*1.2*np.pi*.11**2/.437; ns=sorted(AB); W=np.array([AB[n] for n in ns],float)
    def fly(p,v,cl,cs,cd,ts,h=1/300):
        p,v=np.array(p,float),np.array(v,float); out=[]; t=0
        def acc(v): s=np.linalg.norm(v); e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd); up=np.cross(sd,e); return Kd*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
        for q in ts:
            while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
            out.append(p.copy())
        return np.array(out),v
    p0=np.array([*ball[90][:2],.11]); best={}
    for cd in (.15,.2,.25):
        def g(u,full=False):
            X,_=fly(p0,u[:3],u[3],u[4],cd,np.array(ns)/30-u[5],1/100); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
            return (X,np.hypot(*e.T)) if full else np.r_[e.ravel()/2,u[3:5]/.25,(u[5]-90.4/30)/.012]
        s=least_squares(g,[-18,-14,7,0,.1,90.4/30],loss='soft_l1'); u=s.x; X,e=g(u,True); q=np.arange(.005,1.1,.005); Z,_=fly(p0,u[:3],u[3],u[4],cd,q); i=int(np.argmax(Z[:,1]<0)); best[cd]=u
        St=p0+np.outer(q,u[:3]/np.linalg.norm(u[:3])); d=np.array(u[:2])/np.hypot(*u[:2]); xs=p0[0]+d[0]*(-p0[1]/d[1])
        print('cd',cd,'%.0f km/h'%(np.linalg.norm(u[:3])*3.6),'góc nâng %.1f'%np.degrees(np.arcsin(u[2]/np.linalg.norm(u[:3]))),'cl %.2f cs %.2f'%(u[3],u[4]),'chạm bóng khung %.1f'%(u[5]*30),'px %.1f max %.1f'%(e.mean(),e.max()),'đỉnh %.2f'%Z[:i+1,2].max(),'qua vạch %.2f s'%q[i],Z[i].round(2),'nếu bay thẳng thì tới X=%.2f'%xs)
        for w in ('durmaz','larsson'): p=who[w][97]; j=np.argmin(np.hypot(*(Z[:,:2]-p).T)); print('  qua',w,'cách %.2f m, cao %.2f, sau %.2f s'%(np.hypot(*(Z[j,:2]-p)),Z[j,2],q[j]))
