"""Tọa độ sân (mét) của bóng và cầu thủ từ footage, ghi remotion/geo.json. Chạy sau flight.py."""
import sys,json,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__file__))
from camera import *
R=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))+'/'
C=solve()[1][:3]; cam={int(k):np.array(v) for k,v in json.load(open(R+'research/cam.json')).items()}; b={int(k):v for k,v in json.load(open(R+'remotion/ball.json'))['ball'].items()}
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
raw=[n for n in list(range(35,49))+list(range(68,76))]; g0=np.array([0,0,-9.81])
def sim(p,v,N,k,sub=6):
    o=[p.copy()];h=1/25/sub
    for _ in range(N):
        for _ in range(sub): v=v+(g0-k*np.linalg.norm(v)*v)*h; p=p+v*h
        o.append(p.copy())
    return np.array(o)
T={'rooney':{33:(642,345),40:(715,352),45:(723,367),52:(795,385),58:(822,390),64:(838,392),68:(827,391),70:(827,380),71:(825,375)},
'kompany':{33:(722,358),40:(762,375),45:(792,388),52:(900,405),75:(1025,415)},'richards':{68:(735,378),71:(755,368),75:(790,364)},
'hart':{33:(1320,303),45:(1141+155,190+152),55:(1146+145,210+162),65:(1186+148,210+165),75:(1240+148,210+158),80:(1235+165,185+168),85:(1171+168,160+195)}}
geo={k:{n:gr(n,p)[:2].round(2).tolist() for n,p in t.items()} for k,t in T.items()}
for k in geo: print(k,geo[k])
a=np.array
print('RK33',np.linalg.norm(a(geo['rooney'][33])-geo['kompany'][33]),'RK75',np.linalg.norm(a(geo['rooney'][71])-geo['kompany'][75]),'RRich',np.linalg.norm(a(geo['rooney'][71])-geo['richards'][75]))
# đường bóng tổng hợp: khớp ràng buộc (cản 0,013 và 0)
base=a(geo['rooney'][70])
rows=[]
for k in (0,.007,.013):
    raw2=[n for n in raw if n>=37]
    res=lambda u:(lambda o:np.r_[np.concatenate([(proj(C,cam[n],o[n-37])[0]-b[n]) for n in raw2])/3,(o[-1][:2]-base)/.3])(sim(u[:3],u[3:],38,k))
    r=least_squares(res,[-16,16,2,13,-4,8]); o=sim(r.x[:3],r.x[3:],38,k); rows.append(o)
o=rows[1]; print('0.007 đỉnh',o[:,2].max().round(1),'chạm',o[-1].round(2),'tốc độ ngang TB',np.linalg.norm(o[-1][:2]-o[0][:2])/38*25*3.6)
print('quãng ngang từ Zabaleta',np.linalg.norm(o[-1][:2]-a([-18.3,17.2])))
th=np.radians(10);t=0;w=0;kk=3*9.81/3.6
while th<np.pi/2: w+=kk*np.sin(th)*.001;th+=w*.001;t+=.001
print('đổ như cây',t)
O=o[-1]; G=a([2.7,0,2.2]); vi=(o[-1]-o[-3])*12.5; T0=.46; vo=(G-O)/T0; vo[2]+=9.81*T0/2; dv=vo-vi
print('vào',vi.round(1),np.linalg.norm(vi)*3.6,'ra',vo.round(1),np.linalg.norm(vo)*3.6,'dist',np.linalg.norm(G-O),'góc ngang',np.degrees(np.arccos(vi[:2]@vo[:2]/np.linalg.norm(vi[:2])/np.linalg.norm(vo[:2]))),'dv',np.linalg.norm(dv),'F 9-10ms',.43*np.linalg.norm(dv)/.009,.43*np.linalg.norm(dv)/.01)
ang=lambda x:np.degrees(np.arctan2(x-O[0],O[1])); print('khe',ang(3.66)-ang(-3.66),'bóng',ang(2.7)-ang(3.66)); print('Hart->bóng',2.7-geo['hart'][75][0],'g',2*(2.7-geo['hart'][75][0]-1)/.23**2/9.81)
ball={33:[-18.9,17.7,.4],35:[-18.3,17.2,1.2]}; ball.update({37+i:p.round(2).tolist() for i,p in enumerate(o)})
# Khớp yếu theo chiều sâu: dồn sai số ở điểm tạt (dọc tia nhìn máy quay) thành phần bù giảm dần tới khung 60, để đường bóng liền mạch.
p37,p38=np.array(ball[37]),np.array(ball[38]); d35=np.array(ball[35])-(p37-2*(p38-p37))
for n in range(36,61): ball[n]=((np.array(ball[n]) if n in ball else p37-(p38-p37))+d35*((60-n)/25)**2).round(2).tolist()
ball=dict(sorted(ball.items()))
json.dump({'C':C.round(4).tolist(),'cam':{n:v.round(6).tolist() for n,v in cam.items()},'ball':ball,**geo},open(R+'remotion/geo.json','w'))
