"""Vị trí người, đường bóng (mét) từ góc rộng. Ghi remotion/geo.json. Chạy sau camera.py và ball2d.py.
Nguồn 25 hình/giây, bản clip 30 (cứ 6 khung có 1 khung lặp): thời gian thật = k(n)/25."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
k=lambda n: n-np.floor((np.asarray(n)+1)/6); T=lambda n: k(n)/25
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
B={int(a):np.array(v) for a,v in json.load(open(R/'research/ball2d.json')).items()}
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
# điểm giữa hai chân trên cỏ (px)
PX=dict(james={48:(972,641),62:(1228,630),74:(1262,628),92:(1190,625),98:(1103,628),104:(1044,625),110:(982,622),116:(944,608),122:(884,610),138:(454,686)},
 aguilar={48:(284,615),64:(572,585),104:(700,634),122:(731,654),138:(480,700)},
 u7={48:(616,632),104:(830,646),122:(828,643),138:(430,690)}, u17={48:(505,625),104:(780,600),122:(792,588)},
 u20={48:(592,550),104:(905,546),122:(920,560),138:(550,560)}, u3={48:(1268,605),104:(1222,597),122:(1010,600),138:(556,632)}, u6={48:(1205,660),104:(1281,646),122:(1068,628),138:(623,644)},
 muslera={138:(1540,568),144:(1360,575),148:(1242,550),150:(1205,553)})
Kd=.5*1.2*np.pi*.11**2/.437
def fly(p,v,cl,cs,cd,ts,h=1/240):
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v):
        s=np.linalg.norm(v); e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return Kd*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out),v
def fit(ns,p0,sp,t0,cd=.22,end=None,v0=(3,-22,9),wl=.12):
    ts=T(np.array(ns)); W=np.array([B[n] for n in ns]); cm=[cam[n] for n in ns]
    def g(u,full=False):
        X,_=fly(u[:3],u[3:6],u[6],u[7],cd,ts-u[8],1/90); e=np.array([proj(C,c,x)[0] for c,x in zip(cm,X)])-W
        if full: return X,np.hypot(*e.T)
        r=[e.ravel()/1.5,(u[:3]-p0)/sp,u[6:8]/wl,[(u[8]-t0)/.012]]
        if end is not None:
            Q,_=fly(u[:3],u[3:6],u[6],u[7],cd,[T(152)-u[8]-.012],1/90); r.append([(Q[0][1]-end[0])/.25,(Q[0][2]-end[1])/.05])
        return np.concatenate(r)
    s=least_squares(g,list(p0)+list(v0)+[0,0,t0],loss='soft_l1',max_nfev=80); X,e=g(s.x,True); return s.x,X,e
if __name__=='__main__':
    who={w:{n:gr(n,p)[:2].round(2).tolist() for n,p in d.items()} for w,d in PX.items()}; [print(w,d) for w,d in who.items()]
    jf=np.array(who['james'][122]); print('chân trụ',jf,'cách tâm khung thành %.1f'%np.hypot(*jf))
    p0=np.array([jf[0],jf[1]-.6,.5]); t0=float(T(120)+.024); sh=[n for n in sorted(B) if 121<=n<=151]
    for nm,end in (('tự do',None),('buộc chạm xà',(0.0,2.31))):
        for cd in (.18,.25):
            u,X,e=fit(sh,p0,np.array([.4,.4,.12]),t0,cd,end); v=u[3:6]; q=np.arange(.005,1.6,.005); Z,_=fly(u[:3],v,u[6],u[7],cd,q); i=int(np.argmax(Z[:,1]<0)); 
            print(nm,'cd',cd,'từ',u[:3].round(2),'v %.0f km/h'%(np.linalg.norm(v)*3.6),'góc %.1f'%np.degrees(np.arcsin(v[2]/np.linalg.norm(v))),'cl %.2f cs %.2f'%(u[6],u[7]),'px %.1f'%e.mean(),'đỉnh %.2f'%Z[:,2].max(),'qua vạch %.2f s'%q[i],Z[i].round(2),'khung ~152 là %.2f s'%(T(152)-u[8]))
def export():
    """Ghép ba chặng bay thành một bảng bóng theo khung hình: đầu Aguilar -> ngực James -> chân James -> xà. Chặng 1 và 2 là đường rơi đều nối hai điểm đo; chặng 3 là lời giải có sức cản, buộc chạm xà ở điểm đo được."""
    ag=np.array(who['aguilar'][64]); ball={}
    H1=T(63.5); CH=T(99.3); FT=T(120)+.024; chest=np.array([-2.9,23.3,1.32]); foot=np.array([-.45,22.65,.5])
    ns=[n for n in B if 71<=n<=95]
    def seg1(u,t): a=np.array([ag[0],ag[1],u[0]]); d=CH-H1; q=a+(chest-a)*t/d; q[2]+=4.905*t*(d-t); return q
    s=least_squares(lambda u:np.r_[np.concatenate([(proj(C,cam[n],seg1(u,T(n)-H1))[0]-B[n]) for n in ns])/10,(u[0]-1.9)/.2],[1.9],loss='soft_l1'); print('đầu Aguilar cao %.2f'%s.x[0],'sai số px %.0f'%np.mean([np.hypot(*(proj(C,cam[n],seg1(s.x,T(n)-H1))[0]-B[n])) for n in ns]),'đỉnh %.2f'%max(seg1(s.x,t)[2] for t in np.linspace(0,CH-H1,60)),'dài %.1f'%np.hypot(*(ag-chest[:2])))
    for n in range(64,100): ball[n]=seg1(s.x,T(n)-H1)
    d=FT-CH
    for n in range(100,121): t=T(n)-CH; q=chest+(foot-chest)*t/d; q[2]+=4.905*t*(d-t); ball[n]=q
    sh=[n for n in sorted(B) if 121<=n<=151]; W=np.array([B[n] for n in sh]); cm=[cam[n] for n in sh]; tn=T(np.array(sh))
    def g(u):
        X,_=fly(u[:3],u[3:6],u[6],u[7],.22,np.r_[tn-FT,T(151)+.02-FT],1/90); e=np.array([proj(C,c,x)[0] for c,x in zip(cm,X)])-W
        return np.concatenate([e.ravel()/4,(u[:3]-foot)/[.4,.4,.12],u[6:8]/.12,(X[-1]-[1.4,.05,2.36])/[.3,.05,.03]])
    u=least_squares(g,[*foot,2,-22,8,0,0],loss='soft_l1',max_nfev=80).x; q=np.arange(0,T(151)+.02-FT,.01); Z,_=fly(u[:3],u[3:6],u[6],u[7],.22,q); fr=[n for n in range(121,152)]
    for n in fr: ball[n]=np.array([np.interp(T(n)-FT,q,Z[:,i]) for i in range(3)])
    ball[152]=np.array([1.4,.05,2.36]); ball[156]=np.array([1.35,-.5,.11])
    print('sút %.0f km/h'%(np.linalg.norm(u[3:6])*3.6),'góc %.1f'%np.degrees(np.arcsin(u[5]/np.linalg.norm(u[3:6]))))
    seen=set(); out=dict(C=C.tolist(),cam={str(n):[float(round(x,6)) for x in cam[n]] for n in range(0,201) if n in cam},ball={str(n):p.round(3).tolist() for n,p in sorted(ball.items())},shot=[round(float(x),4) for x in u],**{w:{str(n):p for n,p in d.items() if w!='muslera'} for w,d in who.items() if w!='muslera'},muslera={'48':[-.28,3.48],'100':[-.28,3.48],'122':[-.47,2.4],'150':[.3,1.9]})
    json.dump(out,open(R/'remotion/geo.json','w'),separators=(',',':'))
    for a,n in (('aguilar',104),('u7',104),('u17',104),('u20',104),('u3',104),('u6',104),('u3',122),('u6',122),('u17',122),('u20',122),('u7',122)): j=np.array(who['james'][n]); print(a,n,'cách James %.1f'%np.hypot(*(np.array(who[a][n])-j)),who[a][n])
if __name__=='__main__': export()
