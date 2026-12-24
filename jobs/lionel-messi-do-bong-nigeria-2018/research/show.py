"""Vẽ vạch sân dựng lại đè lên khung hình để soát máy quay: show.py <thư mục> <khung...>"""
from camera import *; import sys; from PIL import ImageDraw
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); ns=sys.argv[2:]; S=Image.new('RGB',(960*2,540*-(-len(ns)//2)))
for i,n in enumerate(ns):
    im=Image.open(f'{CLIP}{int(n):04d}.jpg').convert('RGB').resize((1920,1080)); d=ImageDraw.Draw(im); v=np.array(J['cam'][n])
    for l in L+[[(-3.72,0,0),(-3.72,0,2.44),(3.72,0,2.44),(3.72,0,0)]]:
        p=proj(C,v,np.array(l)); dep=(np.array(l)-C)@basis(*v[:3])[2]
        for a,b,z in zip(p,p[1:],dep): 
            if z>1 and abs(a).max()<4000 and abs(b).max()<4000: d.line([tuple(a),tuple(b)],fill=(255,0,200),width=2)
    S.paste(im.resize((960,540)),(i%2*960,i//2*540))
S.save(sys.argv[1]+'/show.png')
