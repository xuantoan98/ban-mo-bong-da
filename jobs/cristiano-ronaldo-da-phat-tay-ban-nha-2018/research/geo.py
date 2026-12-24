"""Vị trí người trên sân (mét), đường bay, tầm nhìn của De Gea, các phép thử. Ghi remotion/geo.json và in số liệu cho lời dẫn.
Chạy: .venv/bin/python jobs/<slug>/research/geo.py <S.pkl do shot.py ghi>"""
import sys, pickle
from flight import *
CD=.25; S,p0=pickle.load(open(sys.argv[1],'rb')); x=S[CD][0]; u=x[8:14]; V0=u[:3]; CL,CS,T0=u[3:6]
P=lambda n,x,y,z=0: gr(n,(x*1.5,y*1.5),z)[:2]
# chân De Gea (xa máy, gần máy), tọa độ 1280x720
GK={60:((976,411),(999,415)),98:((973,411),(997,415)),102:((971,412),(998,415)),106:((964,413),(995,417)),108:((959,414),(990,419)),110:((955,415),(984,419)),112:((954,415),(979,419)),114:((959,416),(976,420)),116:((954,420),(976,421)),118:((945,421),(976,424)),120:((931,421),(967,427)),122:((922,422),(954,427)),126:((896,424),(925,429)),130:((867,425),(896,429)),134:((842,427),(868,432)),142:((790,432),(818,432))}
gk={n:np.mean([P(n,*q) for q in v],0) for n,v in GK.items()}
tt=lambda n: TT(n)-T0     # giây từ lúc chân chạm bóng
# vết chân chạy đà: (khung đặt chân, điểm)
RUN=[(30,(130,497)),(60,(158,497)),(72,(198,497)),(84,(245,497)),(95,(317,500))]
run=[(n,P(n,*q)) for n,q in RUN]
WALL={'22':(606.5,468),'17':(618,474),'3':(633,474),'5':(646,476)}; wall={k:P(98,*v) for k,v in WALL.items()}
OTH={'5pt':(98,(354,528)),'8pt':(98,(240,458)),'11':(98,(561,447)),'20':(98,(818,505)),'18':(98,(784,503))}
if __name__=='__main__':
    print('T0 %.3f'%T0,'chạm bóng ở khung',[round(n,1) for n in np.arange(96,101,.1) if abs(np.interp(n,range(96,102),[tt(q) for q in range(96,102)]))<.006])
    for n in GK: print('De Gea khung',n,'t=%.2f'%tt(n),gk[n].round(2))
    for i,(n,q) in enumerate(run): print('đà',n,'t=%.2f'%tt(n),q.round(2),'' if not i else 'bước %.2f m'%np.hypot(*(q-run[i-1][1])),'cách bóng %.2f'%np.hypot(*(q-p0[:2])))
    print({k:v.round(2).tolist() for k,v in wall.items()},{k:P(n,*q).round(2).tolist() for k,(n,q) in OTH.items()})
    print('bàn chân sút, khung 97/98/99',[P(n,*q,z).round(2).tolist() for n,q,z in ((97,(270,473),.45),(98,(287,492),.2),(99,(326,497),.12))],'dt',[round(tt(n)-tt(n-1),3) for n in (97,98,99)])
    q=np.arange(0,1.12,.01); Z=fly(p0,V0,CL,CS,CD,q); i=int(np.argmax(Z[:,1]<0)); fl=np.interp(0,-Z[:i+1,1],q[:i+1]); print('bay tới vạch %.2f s'%fl,Z[i].round(2),'tốc độ %.0f km/h'%(3.6*np.linalg.norm(V0)))
    eye=lambda t: np.r_[np.interp(t,[tt(n) for n in gk],[v[0] for v in gk.values()]),np.interp(t,[tt(n) for n in gk],[v[1] for v in gk.values()]),1.65]
    for t in np.arange(0,1.0,.05):
        z=fly(p0,V0,CL,CS,CD,[t])[0]; v=(fly(p0,V0,CL,CS,CD,[t+.02])[0]-z)/.02; e=eye(t); k=(14.6-e[1])/(z[1]-e[1]); w=e+(z-e)*k; h=z[0]-z[1]*v[0]/v[1]
        print('t %.2f'%t,'bóng',z.round(2),'tia mắt cắt hàng rào X %.2f Z %.2f'%(w[0],w[2]) if z[1]>14.6 else 'đã qua rào','hướng bay cắt vạch X %.2f'%h, 'ngoài đường cột' if z[0]<-3.66 else '')
