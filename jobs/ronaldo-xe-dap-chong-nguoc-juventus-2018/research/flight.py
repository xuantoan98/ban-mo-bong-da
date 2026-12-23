"""Máy quay từng khung hình của góc toàn cảnh và vị trí bóng trên hình. Ghi cam.json, ball2d.json. Chạy từ gốc dự án: .venv/bin/python jobs/<slug>/research/flight.py"""
import sys,json,numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); from camera import *
from PIL import Image
R=Path(__file__).resolve().parents[1]; img=lambda n: np.asarray(Image.open(f'public/jobs/{R.name}/f2/{n:04d}.jpg').convert('L')).astype(float)
c,x,e=solve(); C=x[:3]; KEY={n:x[3+4*i:7+4*i] for i,n in enumerate(P)}; print('máy quay',C.round(1),'sai số TB',np.abs(e).mean().round(2),'px')
W3=np.array(list(N.values()))
def track(a,b):
    v=KEY[a].copy(); st=1 if b>a else -1; I=img(a); out={a:v}; h=20;s=16
    for n in range(a+st,b+st,st):
        M=img(n); A=[];B=[]
        for p in proj(C,v,W3):
            if not(h+s<p[0]<1919-h-s and h+s<p[1]<1079-h-s): continue
            xi,yi=int(p[0]),int(p[1]); t=I[yi-h:yi+h,xi-h:xi+h]; t=(t-t.mean())/(t.std()+1e-6); w=M[yi-h-s:yi+h+s,xi-h-s:xi+h+s]
            sv=np.lib.stride_tricks.sliding_window_view(w,(2*h,2*h)); m=sv.mean((2,3)); sd=sv.std((2,3)); cc=np.einsum('ijkl,kl->ij',sv,t)/(4*h*h)/(sd+1e-6)
            i,j=np.unravel_index(cc.argmax(),cc.shape)
            if cc[i,j]>.75: A.append((j-s,i-s)); B.append(p)
        D=np.array(A,float); Q=np.array(B); X=np.array([C+50*ray(C,v,q) for q in Q])
        r=least_squares(lambda u:(proj(C,np.r_[u[:2],v[2],u[2]],X)-Q-D).ravel(),[v[0],v[1],v[3]],x_scale=[.01,.01,.1],loss='soft_l1'); v=np.array([r.x[0],r.x[1],v[2],r.x[2]]); out[n]=v; I=M
    return out
cam={}
for a,b in ((0,32),(32,58)):  # bám hai chiều rồi trộn để hết trôi
    F,G=track(a,b),track(b,a); print('trôi',a,b,(F[b]-KEY[b]).round(4))
    for n in range(a,b+1): k=(n-a)/(b-a); cam[n]=F[n]*(1-k)+G[n]*k
B=[(1364,404),(1352,392),(1339,380),(1327,368),(1317,359),(1303,346),(1293,336),(1284,326),(1273,317),(1264,308),(1254,300),(1245,293),(1236,286),(1227,280),(1217,274),(1209,270),(1201,267),(1192,264),(1183,262),(1175,261),(1165,261),(1157,262),(1147,264),(1137,267),(1127,270),(1118,275),(1108,282),(1099,289),(1090,296),(1082,306),(1074,317),(1066,329),(1058,341),(1051,356),(1042,372),(1034,387),(1026,404),(1016,423),(997,428),(959,409),(924,390),(890,375),(854,362),(821,351),(787,342),(755,335),(725,331),(694,331),(663,331),(631,336),(600,341),(574,350),(543,358),(514,371)]
json.dump({str(n):list(map(float,cam[n])) for n in cam},open(R/'research/cam.json','w')); json.dump(B,open(R/'research/ball2d.json','w'))
