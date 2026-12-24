"""Cú sút trong không gian: ghép góc rộng với góc sau lưng Ronaldo (máy quay tầm xa sau khung thành đối diện). Chưa xuất geo.json: kết quả in ra màn hình.
Góc sau lưng: đo bóng SO VỚI góc trên bên phải khung thành (mép ngoài) nên không phụ thuộc máy lia. Tọa độ 1280x720."""
import sys
from flight import *
# khung: (bóng), (góc trên phải khung thành)
RB={310:((889.6,239),(955,108)),314:((908,200),(947,126)),318:((927.6,182),(943,165)),322:((938,175),(940,201)),326:((946,180),(937,242)),330:((945,202),(929,289.5)),334:((935,231),(915,337)),338:((910,269),(890.6,389)),342:((874,312.5),(860,441)),346:((841,348),(833,479)),350:((801.5,382),(802.5,508.5)),354:((763,406),(776,525)),358:((736,414),(761,523)),362:((707.6,416),(751,510)),366:((687.5,419),(750,488)),370:((675.7,420),(756,466)),374:((666,416),(771,427)),378:((658,406),(790,384.5)),382:((648.5,409),(809,344))}
# khung: (bóng), (chân cột phải, mép ngoài) khi góc trên ra khỏi hình
RL={288:((727,583),(964,583)),298:((772,465.6),(956,589)),302:((815,376),(955,605)),306:((858,292.6),(950,612))}
ZOOM=lambda m,a: 1+a*max(0,312-m)/24+max(0,m-370)*.010
TOP=np.array([-3.78,0,2.56]); BOT=np.array([-3.78,0,0.])
def off(c,f,roll,P,A):   # lệch điểm P so với mốc A trong ảnh khi máy nhìn thẳng vào A
    d=TOP-c; v=[np.arctan2(d[1],d[0]),np.arcsin(d[2]/np.linalg.norm(d)),roll,1.]; p=proj(c,v,np.array([P,A])); q=(p-[960,540])*f/1000; return q[0]-q[1]
p0=np.mean([gr(n,p,.11) for n,p in B0PX.items()],0); ns=sorted(AB); T1=np.array([TT(n) for n in ns]); W=np.array([AB[n] for n in ns]); m2=sorted(RB)+[298,302,306]
def g(x,cd,full=False):
    c=x[:3]; f,roll,a,k,mc=x[3:8]; u=x[8:14]; f=f*1e4
    ta=np.maximum(T1-u[5],1e-4); tb=np.array([(m-mc)/30/k for m in m2]); q=np.r_[ta,tb]; o=np.argsort(q); X=np.zeros((len(q),3)); X[o]=fly(p0,u[:3],u[3],u[4],cd,q[o],1/100)
    e1=np.array([proj(C,cam[n],z)[0] for n,z in zip(ns,X)])-W; e2=[]
    for m,z in zip(m2,X[len(ns):]):
        (b,r),A=(RB[m],TOP) if m in RB else (RL[m],BOT); e2.append(off(c,f*ZOOM(m,a),roll,z,A)-np.subtract(b,r))
    e2=np.array(e2); (b,r)=RL[288]; e0=off(c,f*ZOOM(288,a),roll,p0,BOT)-np.subtract(b,r); h=off(c,f,roll,TOP,BOT)-[1.5,-526]; bar=off(c,f,roll,np.array([.0,0,2.56]),TOP); slope=(bar[1]/bar[0]+19/803)*400
    if full: return X,np.hypot(*e1.T),np.hypot(*e2.T),e0,h
    w=np.array([.35 if m<309 else 1. for m in m2])[:,None]
    return np.r_[(e1/3).ravel(),(e2*w/3).ravel(),e0/4,h/2,slope/2,(c[1]-107)/6,(c[2]-2)/2,(a-.05)/.04,(k-3.2)/.4,(mc-293.6)/.4,u[3]/.3,(u[5]+.12)/.03]
if __name__=='__main__':
    S={}
    for cd in (.15,.2,.25,.3):
        best=None
        for cs in (-.25,-.1):
            x0=[-6,107,2,2.2,0,.05,3.2,293.6,-1,-25,8,0,cs,-.12]
            s=least_squares(g,x0,args=(cd,),loss='soft_l1',x_scale=[5,5,1,.2,.01,.03,.3,.3,3,4,2,.1,.1,.03],max_nfev=120)
            if best is None or s.cost<best.cost: best=s
        x=best.x; u=x[8:14]; X,e1,e2,e0,h=g(x,cd,True); q=np.arange(.01,1.3,.01); Z=fly(p0,u[:3],u[3],u[4],cd,q); i=int(np.argmax(Z[:,1]<0)); d=u[:2]/np.hypot(*u[:2]); L_=np.array([-d[1],d[0]]); dev=(Z[:i+1,:2]-p0[:2])@L_
        S[cd]=(x,q[:i+1],Z[:i+1])
        print('cd',cd,'cost %.1f'%best.cost,'%.0f km/h'%(np.linalg.norm(u[:3])*3.6),'nâng %.1f'%np.degrees(np.arcsin(u[2]/np.linalg.norm(u[:3]))),'cl %.2f cs %.2f'%(u[3],u[4]),'px rộng %.1f/%.1f sau %.1f/%.1f'%(np.median(e1),e1.max(),np.median(e2),e2.max()),'đỉnh %.2f'%Z[:i+1,2].max(),'vạch %.2f s'%q[i],Z[i].round(2),'thẳng tới X %.2f'%(p0[0]-p0[1]*d[0]/d[1]),'lệch %.2f'%abs(dev[-1]))
        print('    máy 2',x[:3].round(1),'f %.2f roll %.4f a %.3f k %.2f mc %.1f t0 %.3f'%tuple([*x[3:8],u[5]]),'bóng đứng yên',e0.round(1),'cột',h.round(1),'ngoài cột xa nhất X=%.2f'%Z[:,0][:i+1].min())
    import pickle; pickle.dump((S,p0),open(sys.argv[1] if len(sys.argv)>1 else '/dev/null','wb'))
