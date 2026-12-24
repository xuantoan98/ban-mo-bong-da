"""Vị trí người và đường bóng (mét), các con số dùng trong lời. Ghi remotion/geo.json. Chạy sau camera.py."""
from flight import *
from curve import run
# điểm giữa hai chân trên cỏ, đọc trên footage 1280x720
PX=dict(quaresma={60:(836,303),66:(808,310),72:(787,316),78:(777,320),82:(789,322),86:(796,322),90:(812,326),94:(827,328),98:(812,330),102:(828,333)},
 u3={60:(823,304),66:(800,303),72:(773,312),78:(773,313),82:(757,311),86:(764,315),90:(775,312),94:(787,316),98:(777,319),102:(803,325)},
 u17={60:(870,333),66:(856,330),72:(875,335),78:(823,330),82:(834,327),86:(846,327),90:(867,321),94:(885,320),98:(885,322),102:(905,327)},
 u19={103:(599,407)},u9={103:(510,340)},u6={103:(577,350)},
 gk={110:(83,340),112:(118,340),114:(165,338),118:(214,340),120:(256,340),122:(278,342),124:(311,342),126:(341,343),128:(368,341)})
if __name__=='__main__':
    who={w:{n:gr(n,p)[:2].round(2).tolist() for n,p in d.items()} for w,d in PX.items()}
    for w,d in who.items(): print(w,d)
    t=lambda n: float(T(n)-T0)
    print('thời gian từ lúc sút:',{n:round(t(n),2) for n in (24,42,48,80,82,98,100,118,120,122,124,126,128,130,132,134)})
    r=run(None); u=r[-1]; print('sút',np.round(u,3))
    q=np.arange(0,1.6,.01); Z,_=fly(u[:3],u[3:6],u[6],u[9],u[8],q); i=int(np.argmax(Z[:,1]<0)); print('qua vạch %.2f s'%q[i],Z[i].round(2),'đỉnh %.2f m lúc %.2f s'%(Z[:,2].max(),q[Z[:,2].argmax()]),'đường dài %.1f'%np.hypot(*(Z[i]-Z[0])[:2]))
    Zs,_=fly(u[:3],u[3:6],u[6],0,u[8],q); j=int(np.argmax(Zs[:,1]<0)); print('không xoáy ngang: qua vạch',Zs[j].round(2),'cột 3.72, lệch',(Zs[j]-Z[i])[0].round(2))
    # thời điểm bóng cách đường thẳng ban đầu; hướng bóng so với cột xa
    d=u[3:5]/np.hypot(*u[3:5]); n=np.array([d[1],-d[0]]); off=(Z[:,:2]-u[:2])@np.array([-d[1],d[0]]); print('lệch ngang so với hướng đầu:',{round(float(q[a]),1):round(float(off[a]),2) for a in range(0,i+1,20)})
    for a in range(0,i,10):
        v=(Z[a+1]-Z[a])[:2]; print('t %.1f hướng tới X=%.1f cao %.2f'%(q[a],Z[a][0]-v[0]/v[1]*Z[a][1],Z[a][2]),end=' | ')
    print(); b=Z[0][:2]; A=lambda x: np.degrees(np.arctan2(x-b[0],b[1])); print('góc khung thành %.1f°'%(A(3.72)-A(-3.72)),'góc rời chân %.1f°, cột xa %.1f°, điểm vào %.1f°'%(np.degrees(np.arctan2(u[3],-u[4])),A(3.72),A(Z[i][0])))
    sp=np.linalg.norm(u[3:6]); vend=(Z[i]-Z[i-1])/.01; print('tốc độ đầu %.0f cuối %.0f km/h'%(sp*3.6,np.linalg.norm(vend)*3.6),'xoáy ứng với Cs~Sp: %.1f vòng/s'%(u[9]*sp/.11/2/np.pi),'năng lượng %.0f J'%(.5*.43*sp**2))
    print('lực ngang ban đầu %.1f N = %.2f lần trọng lượng'%(Kd*.43*sp**2*u[9],Kd*sp**2*u[9]/9.81))
    for w in ('u3','u17'): 
        for m in (82,94,102): print(w,m,'cách Quaresma %.1f'%np.hypot(*(np.array(who[w][m])-who['quaresma'][m])))
    ball={}
    for m in range(103,143):
        s=float(T(m)-u[7]); 
        if 0<=s: X,_=fly(u[:3],u[3:6],u[6],u[9],u[8],[min(s,q[i])]); ball[str(m)]=X[0].round(3).tolist()
    json.dump(dict(C=C.tolist(),cam={str(a):[round(float(x),6) for x in v] for a,v in cam.items()},ball=ball,path=Z[:i+1:2].round(3).tolist(),straight=Zs[:j+1:2].round(3).tolist(),dt=.02,who=who),open(R/'remotion/geo.json','w'),separators=(',',':'))
