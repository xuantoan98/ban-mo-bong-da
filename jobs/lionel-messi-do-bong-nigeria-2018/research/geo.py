"""Gom mọi vị trí (mét) và các con số dùng trong lời. Ghi remotion/geo.json. Chạy sau camera.py, shot.py."""
from runners import *
from flight import *
S=json.load(open(R/'research/shot.json')); u=np.array(S['u']); CD=.25
fm,vm,*_=track(HM,MZ); fo,vo,*_=track(HO,OZ)
# đường chuyền, ràng buộc điểm tới bằng vị trí Messi ở khung 72
k=gr(10,(952,431)); D=S15(PASS); ns=sorted(D); W=np.array([D[n] for n in ns]); ts=T(np.array(ns)); end=np.array([*(fm(72)+np.array([0,-.2])),.95]); p0=np.array([k[0],k[1],.11])
def res(q):
    X,_=fly(q[:3],q[3:6],q[6],q[7],CD,np.append(ts,T(72))-q[8],1/100); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
    return np.concatenate([e.ravel()/3,(q[:3]-p0)/[.4,.4,.05],q[6:8]/.3,[(q[8]-T(10)-.02)/.02],(X[-1]-end)/[.35,.35,.15]])
q=least_squares(res,[*p0,-10,-18,6,.2,.1,T(10)+.02],loss='soft_l1',max_nfev=150).x
t0=q[8]; tth=float(T(72)); tft=tth+40.5/90; tsh=u[8]
P=lambda t: fly(q[:3],q[3:6],q[6],q[7],CD,[max(0,t-t0)])
A,vA=[z[0] for z in P(tth)]
roll=sorted(ROLL); tr=T(np.array(roll)); G=np.array([gr(n,ROLL[n],.11)[:2] for n in roll]); sel=tr>T(95)
tr2=np.append(tr[sel],[tsh]*3); G2=np.vstack([G[sel]]+[u[:2]]*3); F=np.array(end); foot=np.array([fm(85)[0]-.15,fm(85)[1]-.45])
tr2=np.append(tr2,[tft]*3); G2=np.vstack([G2]+[foot]*3); c=[np.polyfit(tr2-tft,G2[:,i],3 if i else 2) for i in (0,1)]
rp=lambda t: np.array([np.polyval(z,t-tft) for z in c]); rv=lambda t: np.array([np.polyval(np.polyder(z),t-tft) for z in c])
def ball(t):
    if t<t0: return k.tolist()[:2]+[.11]
    if t<=tth: return P(t)[0][0].tolist()
    if t<=tft:
        s=(t-tth)/(tft-tth); a=rp(tft); d=tft-tth; vz=(.25-A[2]+4.905*d*d)/d; h=t-tth; return [A[0]+(a[0]-A[0])*s,A[1]+(a[1]-A[1])*s,A[2]+vz*h-4.905*h*h]
    if t<=tsh:
        h=t-tft; z=.11+max(0,.14+.9*h-4.905*h*h); return [*rp(t),z]
    return fly(u[:3],u[3:6],u[6],u[7],.2,[t-tsh])[0][0].tolist()
if __name__=='__main__':
    kmh=lambda v: np.linalg.norm(v)*3.6
    print('chuyền: dài %.1f m, bay %.2f s, rời chân %.0f km/h, đỉnh %.1f m, tới %.1f m/s = %.0f km/h'%(np.hypot(*(A-q[:3])[:2]),tth-t0,kmh(q[3:6]),max(ball(t)[2] for t in np.arange(t0,tth,.02)),np.linalg.norm(vA),kmh(vA)),'v',vA.round(1),'chạm ở',A.round(2))
    m=np.array([*vm(72),0]); r=vA-m; print('Messi %.1f m/s = %.0f km/h; bóng so với Messi %.1f m/s = %.0f km/h; năng lượng còn %.0f%%; chạy ngược %.0f km/h, %.1f lần'%(np.linalg.norm(m),kmh(m),np.linalg.norm(r),kmh(r),100*(r@r)/(vA@vA),kmh(vA+m),((vA+m)@(vA+m))/(vA@vA)))
    d=tft-tth; a=rp(tft); w=np.array([(a[0]-A[0])/d,(a[1]-A[1])/d,(.25-A[2]+4.905*d*d)/d]); dv=w-vA; print('sau đùi v',w.round(1),'%.0f km/h, dv %.1f m/s, xung lượng %.1f N.s, còn so với Messi %.1f m/s, cao nhất %.2f m'%(kmh(w),np.linalg.norm(dv),.43*np.linalg.norm(dv),np.linalg.norm(w-m),A[2]+max(0,w[2])**2/19.62))
    for cm in (3,10): tt=2*cm/100/np.linalg.norm(r); print('  hãm trong %d cm: %.0f ms, lực TB %.0f N = %.0f kg'%(cm,tt*1e3,.43*np.linalg.norm(dv)/tt,.43*np.linalg.norm(dv)/tt/9.81))
    print('chạm chân ở',a.round(2),'rời chân %.1f m/s = %.0f km/h'%(np.hypot(*rv(tft)),3.6*np.hypot(*rv(tft))),'lúc sút %.1f m/s'%np.hypot(*rv(tsh)),'đi %.1f m trong %.2f s'%(np.hypot(*(rp(tsh)-a)),tsh-tft),'góc rẽ %.0f°'%np.degrees(np.arctan2(-(u[0]-a[0]),a[1]-u[1])))
    print('điểm sút',u[:3].round(2),'v %.0f km/h'%kmh(u[3:6]))
    for t in np.append(np.arange(tft,tsh,.2),tsh):
        n=int(np.argmin(abs(T(np.arange(0,130))-t))); b=np.array(ball(t))[:2]; M_,O_=fm(n),fo(n); print('t+%.2f khung %d bóng'%(t-tft,n),b.round(1),'Messi',M_.round(1),'%.1f'%np.hypot(*vm(n)),'Omeruo',O_.round(1),'%.1f'%np.hypot(*vo(n)),'| bóng-Messi %.1f bóng-Omeruo %.1f M-O %.1f'%(np.hypot(*(b-M_)),np.hypot(*(b-O_)),np.hypot(*(M_-O_))))
    ang=lambda p:[np.degrees(np.arctan2(x-p[0],p[1])) for x in (-3.66,3.66)]
    for nm,p in (('thật',u[:2]),('nếu đi thẳng',(a[0],u[1]))): z=ang(p); print('góc khung thành',nm,np.round(z,1),'%.1f°'%(z[1]-z[0]))
    g=np.array([-3.33,2.51]); tt=np.arange(0,.7,.002); Z,_=fly(u[:3],u[3:6],u[6],u[7],.2,tt); i=int(np.argmin(np.hypot(*(Z[:,:2]-g).T))); j=int(np.argmax(Z[:,1]<0)); print('thủ môn góc %.1f°'%np.degrees(np.arctan2(g[0]-u[0],u[1]-g[1])),'cách người sút %.1f'%np.hypot(*(g-u[:2])),'bóng lướt qua cách %.1f m lúc %.2f s cao %.1f'%(np.hypot(*(Z[i,:2]-g)),tt[i],Z[i,2]),'qua vạch',Z[j].round(2),'%.2f s'%tt[j],'dài %.1f'%np.hypot(*(Z[j]-Z[0])[:2]))
    n0=int(np.argmin(abs(T(np.arange(30))-t0))); print('lúc chuyền: Messi',fm(n0).round(1),vm(n0).round(1),'Omeruo',fo(n0).round(1),vo(n0).round(1)); print('Omeruo đạt 7 m/s ở',[round(float(T(n)-t0),2) for n in range(10,80) if np.hypot(*vo(n))>7][:1],'Messi',[round(float(T(n)-t0),2) for n in range(10,80) if np.hypot(*vm(n))>7][:1],'quãng Messi chạy lúc bóng bay %.1f m'%sum(np.hypot(*(fm(n+1)-fm(n))) for n in range(n0,72)))
    N=range(0,193); BL={n:np.round(ball(float(T(n))),3).tolist() for n in N if T(n)<tsh+.56}
    sm=lambda f,n: f(min(n,124))+ (0 if n<=124 else 0)
    who=dict(messi={n:fm(n).round(3).tolist() for n in range(0,127,3)},omeruo={n:fo(n).round(3).tolist() for n in range(0,121,3)},gk={n:gr(n,p)[:2].round(2).tolist() for n,p in GKF.items()},idowu={n:gr(n,p)[:2].round(2).tolist() for n,p in IDO.items()},banega={0:k[:2].round(2).tolist()})
    dt=.02; tm=np.arange(0,tsh+.54,dt); json.dump(dict(C=C.tolist(),cam={str(a_):[round(float(x),6) for x in v] for a_,v in cam.items()},ball=BL,path=[np.round(ball(t),3).tolist() for t in tm],dt=dt,t=dict(kick=t0,thigh=tth,foot=tft,shot=float(tsh)),who=who),open(R/'remotion/geo.json','w'),separators=(',',':'))
