"""Dò bóng trên các góc quay chậm quanh vị trí đọc bằng mắt (tọa độ 1920x1080). Ghi track.json. Chạy: .venv/bin/python jobs/<slug>/remotion/track-ball.py [thư mục ảnh kiểm tra]"""
import json, sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
H=Path(__file__).parent; CL=Path('public/jobs')/H.parent.name/'clip'; O=json.load(open(H/'outline.json'))
KEYS=[({352:(1272,514),360:(1184,646),368:(936,678),376:(1040,722),384:(1100,698),392:(1192,638),400:(1464,618)},24),
 ({408:(1108,470),416:(828,558),424:(520,610),432:(532,690)},26),
 ({**{n:tuple(O[str(n)]['ball']) for n in range(466,487,2)},488:(1082,640),492:(995,566),496:(918,502),500:(835,470),504:(758,489),508:(710,553),512:(694,675),516:(704,819),520:(659,851),524:(579,841),528:(486,841),532:(403,864)},76),
 ({660:(968,270),672:(920,358),684:(904,570),696:(792,550),708:(764,542),720:(804,610),732:(724,690),744:(624,890)},66)]
# Sửa tay sau khi soát ảnh kiểm tra: độ lệch (px) của các khung máy dò nhầm; khung có đường bao thì lấy tâm bóng trong outline.json
FIX={410:(24,-65),411:(155,9),412:(152,-91),413:(143,-61),414:(101,-33),415:(45,21),514:(-80,24),515:(-104,56),517:(-87,35),518:(-82,33)}; DROP=[*range(418,433),491,492,493,494,495,497]
out={}; tiles=[]
for K,r in KEYS:
    ks=sorted(K); yy,xx=np.mgrid[-2*r:2*r+1:2,-2*r:2*r+1:2]; d=np.hypot(xx,yy); w=np.where(d<r*.95,1/(d<r*.95).sum(),0)-np.where((d>r*1.12)&(d<r*1.5),1/((d>r*1.12)&(d<r*1.5)).sum(),0)
    for n in range(ks[0],ks[-1]+1):
        im=Image.open(CL/f'{n:04d}.jpg').convert('RGB'); A=np.asarray(im.resize((1920,1080)),float); L=A.min(2)
        p=np.array([np.interp(n,ks,[K[k][i] for k in ks]) for i in (0,1)]); best=(-1e9,p); R=int(r*(1.1 if n not in ks else .5))
        for step in (6,2):
            c=best[1] if step==2 else p; rg=R if step==6 else 6
            for dx in range(-rg,rg+1,step):
                for dy in range(-rg,rg+1,step):
                    x,y=int(c[0]+dx),int(c[1]+dy); X=np.clip(x+xx,0,1919).astype(int); Y=np.clip(y+yy,0,1079).astype(int); s=(L[Y,X]*w).sum()-.12*np.hypot(x-p[0],y-p[1])*(26/r)
                    if s>best[0]: best=(s,np.array([x,y]))
        out[n]=[int(v) for v in best[1]]
        t=Image.fromarray(A.astype('uint8')); D=ImageDraw.Draw(t); x,y=out[n]; D.ellipse([x-r,y-r,x+r,y+r],outline='red',width=3); q=max(110,int(1.8*r)); t=t.crop((x-q,y-q,x+q,y+q)).resize((130,130)); ImageDraw.Draw(t).text((3,3),str(n),fill='yellow'); tiles.append(t)
for n,(x,y) in FIX.items(): out[n]=[out[n][0]+x,out[n][1]+y]
# Đọc tay trên ảnh 1280x720
for n,(x,y) in {409:(736,311),410:(730,310),411:(715,318),412:(703,324),413:(675,333),414:(633,349),415:(610,357)}.items(): out[n]=[round(x*1.5),round(y*1.5)]
for n in DROP: out.pop(n,None)
for n in range(466,487): out[n]=[round(v) for v in O[str(n)]['ball']]
for a in (491,492,493,494,495,497): lo=max(k for k in out if k<a); hi=min(k for k in out if k>a); t=(a-lo)/(hi-lo); out[a]=[round(out[lo][i]+(out[hi][i]-out[lo][i])*t) for i in (0,1)]
json.dump({str(k):v for k,v in out.items()},open(H/'track.json','w'),separators=(',',':'))
if len(sys.argv)>1:
    W=Image.new('RGB',(130*18,130*(-(-len(tiles)//18))))
    for i,t in enumerate(tiles): W.paste(t,(130*(i%18),130*(i//18)))
    W.save(sys.argv[1]+'/track.jpg')
