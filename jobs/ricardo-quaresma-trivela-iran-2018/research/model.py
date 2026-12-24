"""Các phép thử "nếu như" trên cú sút đã khớp ở flight.py. Kết quả chỉ là mô hình, sai số xem fact-check.md."""
from flight import *
from curve import run
u=run(None)[-1]; q=np.arange(0,1.8,.005); POST,BAR=3.66,2.44
def hit(rot=0,elev=0,cs=1.,sp=1.,start=0.):
    v=np.array(u[3:6]); h=np.hypot(v[0],v[1]); a=np.arctan2(v[1],v[0])+np.radians(rot); e=np.arctan2(v[2],h)+np.radians(elev); V=np.linalg.norm(v)*sp
    Z,_=fly(u[:3],[V*np.cos(e)*np.cos(a),V*np.cos(e)*np.sin(a),V*np.sin(e)],u[6],u[9]*cs,u[8],q); i=int(np.argmax(Z[:,1]<0)); return Z[i],q[i],Z
ok=lambda z: abs(z[0])<POST-.11 and .11<z[2]<BAR-.11
if __name__=='__main__':
    for k in (0,.25,.5,.75,1,1.25,1.5,-1): z,t,_=hit(cs=k); print('xoáy x%.2f: X %.2f (cột 3.66) cao %.2f lúc %.2f'%(k,z[0],z[2],t),'VÀO' if ok(z) else 'ra')
    for r in np.arange(-6,6.1,1): z,t,_=hit(rot=r); print('xoay hướng %+.0f°: X %.2f %s'%(r,z[0],'VÀO' if ok(z) else 'ra'),end=' | ')
    print()
    for e in (-3,-2,-1,1,2,3): z,t,_=hit(elev=e); print('nâng %+d°: cao %.2f %s'%(e,z[2],'VÀO' if ok(z) else 'ra'),end=' | ')
    print()
    for s in (.9,.95,1.05,1.1): z,t,_=hit(sp=s); print('tốc độ x%.2f: X %.2f cao %.2f %s'%(s,z[0],z[2],'VÀO' if ok(z) else 'ra'),end=' | ')
    # cú cong ngược (má trong chân phải) muốn tới cùng điểm phải bắt đầu nhắm vào đâu
    a=[(abs(hit(rot=r,cs=-1)[0][0]-2.53),r) for r in np.arange(0,40,.25)]+[(abs(hit(rot=-r,cs=-1)[0][0]-2.53),-r) for r in np.arange(0,40,.25)]
    r=min(a)[1]; v=np.array(u[3:5]); c,s=np.cos(np.radians(r)),np.sin(np.radians(r)); w=(c*v[0]-s*v[1],s*v[0]+c*v[1]); print('\ncong ngược: xoay %.1f°, nhắm X=%.2f'%(r,u[0]-w[0]/w[1]*u[1]))
    _,_,Z=hit(); d=np.array(u[3:5])/np.hypot(*u[3:5]); off=(Z[:,:2]-u[:2])@np.array([-d[1],d[0]]); print('lệch ngang',{round(float(q[i]),2):round(float(off[i]),2) for i in (40,80,120,160,200,231)})
    aim=[Z[i][0]-(Z[i+1]-Z[i])[0]/(Z[i+1]-Z[i])[1]*Z[i][1] for i in range(230)]; print('hướng bay lọt vào trong cột lúc %.2f s'%q[int(np.argmax(np.array(aim)<3.66))]); z=Z[:,2]; print('cao hơn xà từ %.2f tới %.2f s'%(q[np.argmax(z>2.44)],q[len(z[:232])-1-np.argmax(z[:232][::-1]>2.44)]))
    # đường của các phép thử, cho phần 3b và 3h
    def cutp(Z,t): i=int(round(t/.005)); return Z[:i+1:4].round(3).tolist()
    W={}
    for name,kw in dict(half=dict(cs=.5),wide3=dict(rot=3),reverse=dict(cs=-1,rot=r),fast=dict(sp=1.05),slow=dict(sp=.95),**{f'fan{a}':dict(rot=a) for a in (-4,-2,2,3)}).items():
        z,t,Z=hit(**kw); W[name]=cutp(Z,t); print('\n',name,z.round(2),round(float(t),2),'VÀO' if ok(z) else 'ra',end='')
    json.dump(W,open(R/'remotion/whatif.json','w'),separators=(',',':'))
