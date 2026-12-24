"""Cú sút trong không gian: ghép góc rộng với góc sau lưng Modrić (quay chậm). Bóng ở góc sau lưng đo SO VỚI mép trong cột phải, nên không phụ thuộc máy lia. Tọa độ 1280x720. Ghi shot.json."""
from flight import *
IN=-3.66; TOP=np.array([IN,0,2.56]); BOT=np.array([IN,0,0.])
RT={516:((700.8,300),(698,116)),520:((676.5,316),(683.5,125.5)),524:((656.8,327.3),(671,124.5)),534:((615,342),(671.5,78))}
RL={476:((838.4,508),(1049,659)),480:((828,416.7),(980.6,660)),484:((824,354),(933.4,660)),488:((837,294),(905,664)),492:((857.7,254),(895.5,670.4)),496:((860.7,229.6),(878.3,678.7)),500:((844,221),(845.7,696.6)),556:((541,369),(708,629.7)),558:((547,384),(715,615.6)),560:((549,391),(716,607.3))}
def off(c,f,roll,P_,A):
    d=TOP-c; v=[np.arctan2(d[1],d[0]),np.arcsin(d[2]/np.linalg.norm(d)),roll,1.]; p=proj(c,v,np.array([P_,A])); q=(p-[960,540])*f/1000; return q[0]-q[1]
p0=P(113,333.5,424.5,.11); ns=sorted(AB); T1=np.array([TT(n) for n in ns]); W=np.array([AB[n] for n in ns]); m2=sorted(list(RT)+list(RL))
def g(x,cd,full=False):
    c=x[:3]; f,roll,z2,k,mc=x[3:8]; u=x[8:14]; f=f*1e4
    ta=np.maximum(T1-u[5],1e-4); tb=np.array([(m-mc)/30/k for m in m2]); q=np.r_[ta,tb]; o=np.argsort(q); X=np.zeros((len(q),3)); X[o]=fly(p0,u[:3],u[3],u[4],cd,q[o],1/100)
    e1=np.array([proj(C,cam[n],z)[0] for n,z in zip(ns,X)])-W; e2=[]
    for m,z in zip(m2,X[len(ns):]):
        (b,r),A=(RT[m],TOP) if m in RT else (RL[m],BOT); e2.append(off(c,f*(z2 if m>550 else 1),roll,z,A)-np.subtract(b,r))
    e2=np.array(e2)
    if full: return X,np.hypot(*e1.T),np.hypot(*e2.T)
    return np.r_[(e1/3).ravel(),(e2/4).ravel(),(c[1]-107)/6,(c[2]-2)/2,(k-3)/.6,(mc-471)/1,u[3]/.3,(u[5]-3.76)/.02,(f/1e4-2.3)/.5]
if __name__=='__main__':
    print('bóng lúc sút',p0.round(2),'cách tâm khung thành %.1f'%np.hypot(*p0[:2]),'cách cột phải %.1f'%np.hypot(p0[0]+3.66,p0[1])); S={}
    for cd in (.15,.2,.25,.3):
        best=None
        for cs in (-.25,-.1,.1):
            for cx in (-15,-5,5):
                s=least_squares(g,[cx,107,2,2.3,0,1.3,3,471,-2,-26,6,.1,cs,3.76],args=(cd,),loss='soft_l1',x_scale=[5,5,1,.2,.01,.1,.3,.5,3,4,2,.1,.1,.02],max_nfev=60)
                if best is None or s.cost<best.cost: best=s
        x=best.x; u=x[8:14]; X,e1,e2=g(x,cd,True); q=np.arange(.01,1.3,.01); Z=fly(p0,u[:3],u[3],u[4],cd,q); i=int(np.argmax(Z[:,1]<0)); d=u[:2]/np.hypot(*u[:2]); L_=np.array([-d[1],d[0]]); dev=(Z[:i+1,:2]-p0[:2])@L_
        S[cd]=x.tolist(); print('cd',cd,'cost %.1f'%best.cost,'%.0f km/h'%(np.linalg.norm(u[:3])*3.6),'nâng %.1f'%np.degrees(np.arcsin(u[2]/np.linalg.norm(u[:3]))),'cl %.2f cs %.2f'%(u[3],u[4]),'px rộng %.1f/%.1f sau %.1f/%.1f'%(np.median(e1),e1.max(),np.median(e2),e2.max()),'đỉnh %.2f'%Z[:i+1,2].max(),'vạch %.2f s'%q[i],Z[i].round(2),'hướng đầu tới X %.2f'%(p0[0]-p0[1]*d[0]/d[1]),'lệch %.2f'%abs(dev[-1]),'ngoài nhất X=%.2f'%Z[:i+1,0].min())
        print('    máy 2',x[:3].round(1),'f %.2f roll %.4f z2 %.2f k %.2f mc %.1f t0 %.3f'%tuple([*x[3:8],u[5]]),'e2',dict(zip(m2,e2.round(1).tolist())))
    json.dump(dict(p0=p0.tolist(),S=S),open(R/'research/shot.json','w'))
