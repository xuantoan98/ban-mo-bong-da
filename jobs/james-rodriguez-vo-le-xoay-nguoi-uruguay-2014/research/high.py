"""Góc cao (khung 440-698): phép chiếu mặt sân từ vạch sân, đo chỗ đứng của Muslera lúc James liếc (~546) và lúc James sút (588). Tọa độ px đọc trên lưới (lưới = 1,2 x ảnh gốc, lệch 160)."""
import sys,numpy as np; from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import N
P={548:dict(paF=(470,255),paF0=(880,47),gaF=(1143,169),gaF0=(1235,100),postF=(1428,130),postN=(1728,172),dF=(970,367),dN=(1712,527),spot=(1417,326)),
   590:dict(paF=(410,260),paF0=(830,60),gaF=(1080,180),gaF0=(1177,114),postF=(1367,143),postN=(1659,187),dF=(898,372),dN=(1617,533),gaN=(1850,310),gaN0=(1893,222),spot=(1343,336))}
Q={548:dict(muslera=(1543,201),james=(1320,650),godin=(1330,460),u6=(1636,572),aguilar=None),590:dict(muslera=(1497,199),james=(1092,635),godin=(1120,552),u6=(1312,605),u17=(978,655),u20=(880,503))}
def H(p,w):
    A=[]; 
    for (x,y),(X,Y) in zip(p,w): A+= [[x,y,1,0,0,0,-X*x,-X*y,-X],[0,0,0,x,y,1,-Y*x,-Y*y,-Y]]
    return np.linalg.svd(np.array(A,float))[2][-1].reshape(3,3)
def ap(h,p): q=h@np.array([*p,1.]); return q[:2]/q[2]
if __name__=='__main__':
    for n,d in P.items():
        h=H([(a/1000,b/1000) for a,b in d.values()],[N[k][:2] for k in d]); f=lambda p: ap(h,(p[0]/1000,p[1]/1000))
        print(n,'sai số lớn nhất (m) %.2f'%max(np.hypot(*(f(p)-np.array(N[k][:2]))) for k,p in d.items())); [print('  ',k,f(p).round(2)) for k,p in Q[n].items() if p]
