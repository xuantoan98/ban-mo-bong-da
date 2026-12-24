"""Tìm quả bóng trên từng khung góc rộng: mốc thô đọc bằng mắt, rồi lấy tâm đốm trắng. Ghi ball2d.json. In các khung bị lặp (nguồn 25 hình/giây đổi sang 30)."""
import json,numpy as np
from pathlib import Path
from PIL import Image
R=Path(__file__).resolve().parents[1]; F=lambda n: np.asarray(Image.open(f'public/jobs/{R.name}/clip/{n:04d}.jpg')).astype(float)
S={71:(840,457),74:(931,437),77:(973,430),80:(1016,432),83:(1039,432),86:(1075,442),89:(1086,450),92:(1072,474),95:(1069,494),
121:(946,576),122:(998,547),123:(1019,531),124:(1060,515),126:(1099,494),127:(1120,483),129:(1167,455),130:(1172,449),132:(1192,440),133:(1200,437),134:(1200,430),135:(1207,427),136:(1209,427),138:(1206,420),139:(1205,418),140:(1208,417),141:(1208,415),142:(1210,414),144:(1211,421),145:(1214,421),146:(1224,422),147:(1233,429),148:(1244,432),149:(1228,432),150:(1244,434),151:(1252,438),153:(1256,500),154:(1246,515),156:(1262,550)}
out={}
for n,(x,y) in S.items():
    a=F(n)[y-16:y+17,x-20:x+21]; w=a.min(2); g=np.hypot(*np.mgrid[-16:17,-20:21])
    m=np.clip(w-np.median(w)-.45*(w.max()-np.median(w)),0,None)*(g<17); yy,xx=np.mgrid[y-16:y+17,x-20:x+21]; out[n]=[round(float((m*xx).sum()/m.sum()),1),round(float((m*yy).sum()/m.sum()),1)]
    print(n,(x,y),out[n])
# khung 143-151 bóng lẫn vào biển quảng cáo, đọc bằng mắt trên ảnh phóng to
out.update({143:[1208,417.5],144:[1213,420],145:[1219,422],146:[1224,426.5],147:[1232,427],148:[1242.5,430],150:[1257.6,431],151:[1267,437]})
for n in (89,149,154): out.pop(n)  # nhòe hoặc khung lặp
out=dict(sorted(out.items()))
json.dump(out,open(R/'research/ball2d.json','w'))
p=F(44)[::4,::4]; d=[]
for n in range(45,165): q=F(n)[::4,::4]; d.append((n,abs(q-p).mean())); p=q
print('lặp:',[n for n,v in d if v<1.2])
p=F(1198)[::4,::4]; d=[]
for n in range(1199,1300): q=F(n)[::4,::4]; d.append((n,abs(q-p).mean())); p=q
print('lặp góc chính:',[n for n,v in d if v<1.2])
