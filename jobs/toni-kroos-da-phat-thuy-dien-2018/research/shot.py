"""Cú sút trong không gian: ghép góc rộng với góc sau lưng (lệch 172,1 khung, đồng bộ theo lúc chạm bóng và lúc lưới rung). Ghi remotion/geo.json."""
import re
from geo import *
AB.update({115:(671,360),116:(674,360),117:(678,359),118:(679,361)}); OFF=172.1
src=(R/'remotion/flight.ts').read_text(); RAW={int(a):[tuple(map(float,q.split(','))) for q in re.findall(r'\[(\d+, \d+)\]',b)] for a,b in re.findall(r'(\d{3}): \[(.*?)\]\]',src) for b in [b+']']}
N2=dict(topN=(3.72,0,2.44),postN=(3.72,0,0),topF=(-3.72,0,2.44),postF=(-3.72,0,0),gaN=(9.16,5.5,0),ball=(19.74,9.73,.11),reus=(19.35,10.3,0))
Q={262:dict(postN=(564,643),gaN=(1033,673),ball=(1012,822),reus=(1210,840)),274:dict(postN=(530,660),postF=(938,611),gaN=(1027,697)),286:dict(postF=(910,651),gaN=(940,757))}
LN={262:[(200,869),(960,864),(1700,870)],274:[(100,895),(960,880),(1800,890)],286:[(100,998),(900,984),(1800,991)]}
fr=sorted(RAW); idx={n:i for i,n in enumerate(fr)}
def res(x):
    c=x[:3]; o=[]
    for n in fr:
        v=x[3+4*idx[n]:7+4*idx[n]]; d=dict(topN=RAW[n][1],topF=RAW[n][2],**Q.get(n,{})); o.append((proj(c,v,[N2[k] for k in d])-np.array(list(d.values()))).ravel()/2)
        for p in LN.get(n,[]): r=ray(c,v,p); g=c+r*(-c[2])/r[2]; o.append([(g[0]-20.16)/.12])
    V=x[3:].reshape(-1,4); o.append((np.diff(V,2,axis=0)*[300,300,300,20]).ravel()); return np.concatenate(o)
best=None
for c0 in ([32,11,2],[27,12,1.8],[40,15,3]):
    a=np.arctan2(-c0[1]+3,-c0[0]); x0=[*c0]+[a if a>0 else a+2*np.pi,0.0,0,2.0]*len(fr); s=least_squares(res,x0,loss='soft_l1',max_nfev=400,x_scale=[5,3,1]+[.1,.1,.05,.5]*len(fr))
    if best is None or s.cost<best.cost: best=s
c2=best.x[:3]; cam2={n:best.x[3+4*idx[n]:7+4*idx[n]] for n in fr}; print('máy 2',c2.round(2),'cost',best.cost.round(1),'f',cam2[262][3].round(2))
for n in Q: print(n,{k:(proj(c2,cam2[n],N2[k])[0]-q).round(1).tolist() for k,q in Q[n].items()})
# tam giác hóa
for n in fr:
    m=n-OFF; 
    if m<93 or m>117: continue
    a=int(m); k=m-a; r1=[ray(C,cam[j],AB[j]) for j in (a,a+1)]; r1=r1[0]*(1-k)+r1[1]*k; r1/=np.linalg.norm(r1); r2=ray(c2,cam2[n],RAW[n][0]); w=np.cross(r1,r2); t=np.linalg.solve(np.c_[r1,-r2,w],c2-C); print('tam giác',n,'%.1f'%m,((C+r1*t[0]+c2+r2*t[1])/2).round(2),'hở %.2f'%abs(t[2]*np.linalg.norm(w)))
Kd=.5*1.2*np.pi*.11**2/.437
def fly(p,v,cl,cs,cd,ts,h=1/200):
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v): s=np.linalg.norm(v)+1e-9; e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return Kd*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out),v
p0=np.array([19.74,9.73,.11]); n1=sorted(k for k in AB if k<=116); n2=[n for n in fr if 264<=n<=290]; T1=np.array(n1)/30; T2=(np.array(n2)-OFF)/30; o=np.argsort(np.r_[T1,T2])
def g(u,cd,full=False):
    ts=np.r_[T1,T2]-u[5]; X=np.zeros((len(ts),3)); X[o]=fly(p0,u[:3],u[3],u[4],cd,np.maximum(ts[o],1e-4))[0]
    a=np.array([proj(C,cam[n],x)[0] for n,x in zip(n1,X)])-[AB[n] for n in n1]; b=np.array([proj(c2,cam2[n],x)[0] for n,x in zip(n2,X[len(n1):])])-[RAW[n][0] for n in n2]
    return (np.hypot(*a.T),np.hypot(*b.T)) if full else np.r_[a.ravel()/3,b.ravel()/8,u[3:5]/.3,(u[5]-90.4/30)/.015]
S={}
for cd in (.15,.2,.25,.3):
    u=least_squares(g,[-18,-10,7,0,-.1,90.4/30],args=(cd,),loss='soft_l1').x; a,b=g(u,cd,True); q=np.arange(.005,1.3,.005); Z,_=fly(p0,u[:3],u[3],u[4],cd,q); i=int(np.argmax(Z[:,1]<0)); d=u[:2]/np.hypot(*u[:2]); L=np.array([-d[1],d[0]]); dev=(Z[:i+1,:2]-p0[:2])@L
    print('cd',cd,'%.0f km/h'%(np.linalg.norm(u[:3])*3.6),'nâng %.1f'%np.degrees(np.arcsin(u[2]/np.linalg.norm(u[:3]))),'cl %.2f cs %.2f'%(u[3],u[4]),'khung chạm %.1f'%(u[5]*30),'px %.1f / %.1f'%(a.mean(),b.mean()),'đỉnh %.2f'%Z[:i+1,2].max(),'vạch %.2f s'%q[i],Z[i].round(2),'thẳng tới X %.1f'%(p0[0]-p0[1]*d[0]/d[1]),'lệch ngang %.2f'%abs(dev[-1]),'cost %.0f'%(g(u,cd)**2).sum()); S[cd]=(u,q[:i+1],Z[:i+1])
    for w,h in (('larsson',90),('larsson',97),('durmaz',97)): p=who_=gr(h,PX[w][h])[:2]; j=np.argmin(np.hypot(*(Z[:,:2]-p).T)); print('   ',w,h,'cách %.2f cao %.2f sau %.2f'%(np.hypot(*(Z[j,:2]-p)),Z[j,2],q[j]))
# ---- các phép thử và xuất dữ liệu cho hình (hệ số cản 0,2) ----
u,q,Z=S[.2]; v=np.linalg.norm(u[:3]); az=np.arctan2(u[1],u[0]); el=np.arcsin(u[2]/v)
def go(daz=0,dele=0,spin=1,kv=1,t=1.4,start=p0):
    a,e=az+np.radians(daz),el+np.radians(dele); w=kv*v*np.array([np.cos(e)*np.cos(a),np.cos(e)*np.sin(a),np.sin(e)]); X,_=fly(start,w,u[3],u[4]*spin,.2,np.arange(0,t,.01)); i=int(np.argmax(X[:,1]<0)) or len(X)-1; return X[:i+1]
end=lambda X:(X[-1].round(2).tolist(),'%.2f s'%(len(X)/100))
for nm,k in (('gốc',{}),('không xoáy',dict(spin=0,t=2.5)),('xoáy 90%',dict(spin=.9)),('xoáy 80%',dict(spin=.8)),('xoáy 110%',dict(spin=1.1)),('ngang +1',dict(daz=1)),('ngang -1',dict(daz=-1)),('cao +1',dict(dele=1)),('cao -1',dict(dele=-1))): print(nm,end(go(**k)))
print('gia tốc ngang đầu %.1f m/s2'%(Kd*v*v*abs(u[4])),'vòng xoáy ước (S=cs/1.2..) %.0f-%.0f vòng/s'%(abs(u[4])/1.4*v/.11/2/np.pi,abs(u[4])/1.0*v/.11/2/np.pi))
O=gr(88,PX['olsen'][88])[:2]; b=p0[:2]; 
for w in ('larsson','durmaz'): p=gr(90,PX[w][90])[:2]; d=(b-O)/np.hypot(*(b-O)); print(w,'cách đường nhìn Olsen-bóng %.2f'%abs(d[0]*(p-O)[1]-d[1]*(p-O)[0]))
def solve2(n,tn,tf):  # khung 260: chỉ có hai đỉnh cột, giữ độ nghiêng
    r0=cam2[262][2]; s=least_squares(lambda x:(proj(c2,[x[0],x[1],r0,x[2]],[N2['topN'],N2['topF']])-np.array([tn,tf])).ravel(),cam2[262][[0,1,3]]); return [s.x[0],s.x[1],r0,s.x[2]]
C2={str(n):np.round(v,6).tolist() for n,v in cam2.items()}; C2['260']=np.round(solve2(260,(566,282),(968,292)),6).tolist()
who={w:{str(n):gr(n,p)[:2].round(2).tolist() for n,p in d.items()} for w,d in PX.items()}
who['olsen']={'48':[1.65,.8],'88':[2.05,.87],'99':[1.75,.6],'107':[1.1,.6],'116':[-.6,.5]}
ball={str(n):gr(n,p,.11).round(3).tolist() for n,p in GB.items() if n<=88}; ball['54']=ball['48']; ball['90']=p0.tolist()
for n in range(91,119): t=n/30-u[5]; X=fly(p0,u[:3],u[3],u[4],.2,[max(t,.001)])[0][0]; ball[str(n)]=X.round(3).tolist()
json.dump(dict(C=C.tolist(),cam={str(n):np.round(v,6).tolist() for n,v in cam.items()},C2=c2.tolist(),cam2=C2,ball=ball,shot=[*(float(x) for x in u)],**who),open(R/'remotion/geo.json','w'),separators=(',',':'))
