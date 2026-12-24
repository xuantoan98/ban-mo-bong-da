"""Các con số phụ dùng trong lời: việt vị, lực cản không khí, xuất phát muộn, độ nhạy cú đẩy, vật rơi. Chạy: .venv/bin/python -W ignore research/model.py"""
from geo import *
g=9.81; n0=int(np.argmin(abs(T(np.arange(30))-t0)))
print('VIỆT VỊ lúc bóng rời chân: Messi y %.1f, Omeruo y %.1f'%(fm(n0)[1],fo(n0)[1]),'Idowu',{n:gr(n,p)[:2].round(1).tolist() for n,p in IDO.items()})
s=[float(T(n)-t0) for n in range(n0,40) if fm(n)[1]<fo(n)[1]][:1]; print('  Messi vượt qua Omeruo sau',s,'s')
v0=np.linalg.norm(q[3:6])*3.6; v1=np.linalg.norm(vA)*3.6; tt=np.arange(0,3,.01)
Z,_=fly(q[:3],q[3:6],0,0,0,tt); i=int(np.argmin(abs(tt-(tth-t0)))); print('KHÔNG KHÍ: %.0f -> %.0f km/h; nếu không có khí quyển, sau %.2f s bóng ở %s, cách chỗ thật %.1f m'%(v0,v1,tth-t0,Z[i].round(1),np.linalg.norm(Z[i]-A)))
for d in (.3,.5): print('XUẤT PHÁT MUỘN %.1f s: thiếu %.1f m'%(d,np.hypot(*(fm(72)-fm(int(np.argmin(abs(T(np.arange(72))-(tth-d)))))))))
print('RƠI ĐÙI->CHÂN: %.2f s, cả hai trôi tới trước %.1f m'%(tft-tth,np.hypot(*(np.array(ball(tft))-np.array(ball(tth)))[:2])))
a=rp(tft); b=u[:2]; gk=np.array([-3.33,2.51])
for k_ in (.8,1,1.2):
    p=a+k_*(b-a); print('ĐẨY x%.1f: bóng ở'%k_,p.round(1),'lệch %.1f m'%np.hypot(*(p-b)),'tới Omeruo %.1f, tới thủ môn %.1f'%(np.hypot(*(p-fo(126))),np.hypot(*(p-gk))))
print('MỘT SẢI CHÂN: %.2f s (FIFA: 6 sải); Omeruo muộn %.2f s'%((tsh-tft)/6,8/90))
print('XUNG LƯỢNG 4,5 N.s = chai 1,5 kg rơi từ %.2f m'%((4.5/1.5)**2/2/g))
for h in (21,1,.44): print('RƠI %.2f m: %.2f s'%(h,(2*h/g)**.5))
print('TỔNG: chuyền->đùi %.2f, ->chân %.2f, ->sút %.2f, ->qua vạch 0,53; cộng %.2f s tới lúc sút'%(tth-t0,tft-tth,tsh-tft,tsh-t0))
