"""Vị trí người trên sân, đường bay của đường chuyền và cú đánh đầu (mét). Ghi remotion/geo.json. Chạy sau camera.py.
Một máy quay không cho biết độ sâu của bóng. Độ sâu lấy từ định luật rơi: tìm đường bay (trọng lực + sức cản + xoáy) có hình chiếu trùng nhất với quả bóng trên từng khung hình."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
FPS=30000/1001; J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(k):np.array(v) for k,v in J['cam'].items()}
B={int(k):np.array(v) for k,v in json.load(open(R/'research/ball2d.json')).items()}
KICK,HITN=164.5,240.3
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
# điểm giữa hai chân trên cỏ (px), đọc trên khung hình
PX=dict(persie={164:(690,440),172:(697,453),180:(742,498),188:(812,545),196:(890,589),204:(980,619),212:(1080,627),220:(1150,628),228:(1160,622),240:(1150,622)},
 ramos={164:(693,458),172:(714,463),180:(775,505),188:(865,554),196:(965,601),204:(1080,624),212:(1205,628),220:(1285,622),228:(1300,622),240:(1290,632)},
 pique={164:(425,600),180:(541,659),196:(775,744),212:(1037,771),228:(1146,773),240:(1152,788)},
 robben={164:(492,597),180:(595,665),196:(813,759),212:(1130,791),228:(1358,789),240:(1468,790)},
 alba={164:(760,392),188:(951,502),196:(1064,546),204:(1192,579),240:(1585,597)},
 azpi={164:(495,742),240:(1430,972)}, blind={164:(1103,935)},
 casillas={200:(261,583),212:(510,588),224:(663,583),232:(707,579),240:(712,579),248:(715,585),256:(803,612),264:(930,630),272:(1052,642),280:(1102,655)})
K=.5*1.2*np.pi*.11**2/.437
def fly(p,v,cl,cs,cd,T,h=1/240):
    """cl nâng, cs lệch ngang, cd cản. Trả vị trí tại các mốc T (giây)."""
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v):
        s=np.linalg.norm(v); e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return K*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in T:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out),v
def fit(ns,t0,p0,free0,cd,head=None,wl=.05,gate=None):
    T=np.array([(n-t0)/FPS for n in ns]); W=np.array([B[n] for n in ns])
    def un(u): return (np.array(p0)+(u[5:8] if free0 else 0)),u[:3],u[3],u[4]
    def g(u):
        p,v,cl,cs=un(u); X,_=fly(p,v,cl,cs,cd,T,1/90); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W; r=[e.ravel()/1.5,[cl/wl,cs/wl]]
        if free0: r.append(np.array(u[5:8])/np.array([.35,.35,.08]))
        if gate is not None:  # bóng qua vạch phải lọt trong cột: X tại Y=0
            i=max(1,int(np.argmax(X[:,1]<0)) or len(X)-1); a,b=X[i-1],X[i]; r.append([(a[0]+(b[0]-a[0])*a[1]/(a[1]-b[1])-gate)/.1])
        if head is not None: r.append((X[-1]-head)/np.array([.4,.4,.15]))
        return np.concatenate(r)
    best=None
    for v0 in ([-10,-14,9],[-6,-16,12]) if not free0 else ([0,-14,5],[2,-11,7]):
        s=least_squares(g,v0+[0,0]+([0,0,0] if free0 else []),loss='soft_l1',max_nfev=60); best=s if best is None or s.cost<best.cost else best
    p,v,cl,cs=un(best.x); X,_=fly(p,v,cl,cs,cd,T); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
    return p,v,cl,cs,X,np.hypot(*e.T).mean()
if __name__=='__main__':
    who={w:{n:gr(n,p)[:2].round(2).tolist() for n,p in d.items()} for w,d in PX.items()}; [print(w,d) for w,d in who.items()]
    st=gr(164,(1083,928),.11); vp=np.array(who['persie'][240])
    print('bóng lúc Blind chạm',st.round(2)); up=[n for n in sorted(B) if 168<=n<=240]; dn=[n for n in sorted(B) if 241<=n<=273]
    CD=.23; p,v,cl,cs,X,e=fit(up[::4]+[240],KICK,st,False,CD); a=(p,v,cl,cs); HIT=fly(p,v,cl,cs,CD,[(HITN-KICK)/FPS])[0][0]; vin=fly(p,v,cl,cs,CD,[(HITN-KICK)/FPS])[1]
    print('chuyền v0 %.0f km/h, tới đầu %.0f km/h, góc phát %.0f, góc rơi %.0f, nâng %.2f lệch %.2f, px %.1f'%(np.linalg.norm(v)*3.6,np.linalg.norm(vin)*3.6,np.degrees(np.arcsin(v[2]/np.linalg.norm(v))),np.degrees(np.arcsin(-vin[2]/np.linalg.norm(vin))),cl,cs,e),'chạm',HIT.round(2),'dài %.1f m'%np.hypot(*(HIT-st)[:2]),'cao nhất %.1f'%X[:,2].max())
    p2,v2,cl2,cs2,Y,e2=fit(dn[::2],HITN,HIT,True,CD,wl=.05,gate=-3.45); HIT=p2
    q=np.arange(.005,1.3,.005); Z,_=fly(p2,v2,cl2,cs2,CD,q); k=int(np.argmax(Z[:,1]<0)); IN=HITN+q[k]*FPS
    print('đánh đầu v %.0f km/h'%(np.linalg.norm(v2)*3.6),v2.round(1),'góc %.0f'%np.degrees(np.arcsin(v2[2]/np.linalg.norm(v2))),'px %.1f'%e2,'đỉnh %.2f'%Z[:,2].max(),'qua vạch sau %.2f s'%q[k],Z[k].round(2),'khung %.1f'%IN)
    dv=v2-vin; n=dv/np.linalg.norm(dv); ang=np.degrees(np.arccos(vin@v2/np.linalg.norm(vin)/np.linalg.norm(v2))); h=np.degrees(np.arctan2(vin[1],vin[0])-np.arctan2(v2[1],v2[0]))
    print('vào',vin.round(1),'ra',v2.round(1),'đổi hướng %.0f độ (trên mặt sân %.0f)'%(ang,abs(h)),'dv %.1f m/s'%np.linalg.norm(dv),'lực TB ở 10/15 ms: %.0f/%.0f N'%(.437*np.linalg.norm(dv)/.01,.437*np.linalg.norm(dv)/.015))
    for e_ in (.4,.5,.6): print('  hồi phục',e_,'đầu cần lao tới %.1f m/s'%((v2@n+e_*(vin@n))/(1+e_)))
    cas=np.array(who['casillas'][248]); V=np.linalg.norm(v2); az=np.arctan2(v2[1],v2[0]); ok=[]; flat=[]
    for g in np.arange(-10,40,.5):
        a_=np.radians(g); Q,_=fly(p2,V*np.array([np.cos(a_)*np.cos(az),np.cos(a_)*np.sin(az),np.sin(a_)]),cl2,cs2,CD,np.arange(.01,2,.01)); kk=int(np.argmax(Q[:,1]<0)); m=np.argmin(np.hypot(Q[:,0]-cas[0],Q[:,1]-cas[1])); zl,zc=Q[kk,2] if kk else -1,Q[m,2]
        if .11<zl<2.33: ok.append((g,round(zl,2),round(zc,2)))
    print('góc nào vào khung thành (góc, cao ở vạch, cao ngang Casillas):',ok[::3],ok[-1]); over=[o for o in ok if o[2]>2.6]; print('vừa vào vừa cao hơn 2,6 m ngang Casillas:',over[0] if over else None,over[-1] if over else None)
    d=np.hypot(Z[:,0]-cas[0],Z[:,1]-cas[1]); m=d.argmin(); print('ngang Casillas sau %.2f s, cách ngang %.1f m, cao %.2f'%(q[m],d[m],Z[m,2]))
    for s in (.04,.2,.26): print('sau %.2f s bóng đã đi %.1f m'%(s,np.linalg.norm(Z[int(s/.005)-1]-p2)))
    for a_,b_ in ((164,188),(188,204),(204,228),(228,240),(164,240)): print('VP',a_,b_,'%.1f m/s'%(np.hypot(*(np.array(who['persie'][a_])-who['persie'][b_]))/(b_-a_)*FPS))
    print('Ramos cách VP',[(n,round(float(np.hypot(*(np.array(who['persie'][n])-who['ramos'][n]))),1)) for n in who['ramos']]); print('Casillas cách VP lúc chạm %.1f'%np.hypot(*(np.array(who['persie'][240])-who['casillas'][240])))
    ball={164:st.tolist(),HITN:p2.tolist()}; ns=np.arange(165,241); W,_=fly(*a,CD,(ns-KICK)/FPS); ball.update({int(n):w.tolist() for n,w in zip(ns,W)}); ns=np.arange(241,int(IN)+4); W,_=fly(p2,v2,cl2,cs2,CD,(ns-HITN)/FPS); ball.update({int(n):w.tolist() for n,w in zip(ns,W)})
    # nếu bóng không bị chạm: rơi tiếp tới cỏ
    W,_=fly(*a,CD,(np.arange(240,262)-KICK)/FPS); W=[w for w in W if w[2]>.1]; print('không ai chạm: bóng chạm cỏ khoảng khung %.0f, tại'%(240+len(W)),W[-1].round(1))
    r3=lambda o:{k:[round(x,3) for x in v] for k,v in o.items()}
    json.dump({'C':C.round(4).tolist(),'cam':{n:v.round(6).tolist() for n,v in cam.items()},'hit':HIT.round(3).tolist(),'in':round(float(IN),1),'ball':r3(ball),'free':{240+i:w.round(3).tolist() for i,w in enumerate(W)},'ball2d':{n:v.round(1).tolist() for n,v in B.items()},**who},open(R/'remotion/geo.json','w'))
