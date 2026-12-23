"""Vị trí người trên sân, điểm chạm bóng, đường bay của quả tạt và cú sút (mét). Ghi remotion/geo.json. Chạy sau flight.py.
Một máy quay không cho biết độ sâu, nên bóng được cắt với mặt phẳng đứng nối hai đầu đường bay: đó là giả định chính của phép đo."""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
R=Path(__file__).resolve().parents[1]; C=solve()[1][:3]; cam={int(k):np.array(v) for k,v in json.load(open(R/'research/cam.json')).items()}; B=json.load(open(R/'research/ball2d.json')); bb=np.array(B,float)
FROM,HIT_Y,GOAL_X=np.array([-16.8,8.6]),11.0,-3.4  # chân Carvajal; bóng ngang chấm phạt đền; điểm vào sát cột xa
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
def cut(n,a,b):
    a,b=np.array(a,float),np.array(b,float); u=(b-a)/np.hypot(*(b-a)); m=np.array([-u[1],u[0],0]); r=ray(C,cam[n],bb[n]); return C+r*((np.r_[a,0]-C)@m)/(r@m)
r=ray(C,cam[37],bb[37]+[-4,9]); HIT=C+r*((HIT_Y-C[1])/r[1]); G=np.array([GOAL_X,0])
# điểm chân chạm cỏ (px) đọc trên khung hình
PX=dict(ronaldo={0:(490,595),8:(590,634),18:(735,632),24:(797,632),32:(910,640),52:(1095,665),58:(1130,678)},
  desciglio={0:(515,702),8:(520,692),16:(560,686),24:(700,684),32:(845,684),37:(935,675)},
  barzagli={0:(725,592),8:(665,586),16:(620,574),24:(610,587),32:(650,598),37:(680,594)},
  asamoah={0:(895,558),8:(910,560),16:(950,556),24:(970,562),32:(1025,560),37:(1060,556)},
  vazquez={0:(755,748),8:(778,732),24:(850,712),37:(917,685)},
  buffon={0:(425,518),8:(425,518),32:(385,518),44:(370,540),50:(365,532),58:(392,540)})
if __name__=='__main__':
    who={w:{n:gr(n,p)[:2].round(2).tolist() for n,p in d.items()} for w,d in PX.items()}
    who['ronaldo'][38]=[round(float(HIT[0])+.5,2),round(float(HIT[1])-.6,2)]; who['ronaldo']=dict(sorted(who['ronaldo'].items()))
    up=np.array([cut(n,FROM,HIT[:2]) for n in range(1,38)]); t=np.arange(1,38)/25; s=np.hypot(*(up[:,:2]-FROM).T)
    sh=np.array([cut(n,HIT[:2],G) for n in range(39,53)]); q=np.arange(39,53)/25; d=np.hypot(*(sh[:,:2]-HIT[:2]).T); L=np.hypot(*(HIT[:2]-G)); v=np.polyfit(q,d,1)
    # đường vẽ: đa thức mượt qua số đo
    zc,sc=np.polyfit(np.r_[0,t,37.6/25],np.r_[.11,up[:,2],HIT[2]],3,w=np.r_[12,np.ones(37),6]),np.polyfit(t,s,2); hs=np.polyfit(np.r_[37.6/25,q],np.r_[HIT[2],sh[:,2]],3,w=np.r_[4,np.ones(14)]); D=np.hypot(*(HIT[:2]-FROM)); ball={}
    for n in range(0,38): k=min(1,max(0,np.polyval(sc,n/25)/np.polyval(sc,37.6/25))); p=FROM+(HIT[:2]-FROM)*k; ball[n]=[*p.round(3).tolist(),round(max(.11,float(np.polyval(zc,n/25))),3)]
    ball[37.6]=HIT.round(3).tolist(); ball[0][2]=.11
    end=37.6+L/v[0]*25
    for n in range(39,54): k=min(1,(n-37.6)/(end-37.6)); p=HIT[:2]+(G-HIT[:2])*k; ball[n]=[*p.round(3).tolist(),round(float(np.polyval(hs,n/25)),3)]
    print('máy quay',C.round(1),'chạm',HIT.round(2)); [print(w,d) for w,d in who.items()]
    print('tạt: dài %.1f m, cao nhất %.2f m, gia tốc %.1f'%(D,up[:,2].max(),2*np.polyfit(t,up[:,2],2)[0])); print('sút: %.1f m, %.0f km/h, qua vạch khung %.1f, gia tốc %.1f, cao lúc vào %.2f'%(L,v[0]*3.6,end,2*np.polyfit(q,sh[:,2],2)[0],np.polyval(hs,end/25)),'đỉnh %.2f'%max(ball[n][2] for n in range(39,54)))
    json.dump({'C':C.round(4).tolist(),'cam':{n:v.round(6).tolist() for n,v in cam.items()},'hit':HIT.round(3).tolist(),'ball':ball,'ball2d':bb.round(1).tolist(),**who},open(R/'remotion/geo.json','w'))
