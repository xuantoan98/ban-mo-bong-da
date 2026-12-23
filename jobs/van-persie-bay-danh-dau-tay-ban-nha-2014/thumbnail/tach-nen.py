"""Tách Van Persie khỏi nền cỏ của khung 26 (nét nhất đoạn cận mặt) (footage của job), không sửa khuôn mặt. Chạy từ gốc repo."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
J='jobs/van-persie-bay-danh-dau-tay-ban-nha-2014'
im=np.asarray(Image.open(f'public/{J}/clip/0026.jpg').convert('RGB')).astype(float)
r,g,b=im[...,0],im[...,1],im[...,2]
key=g-np.maximum(r,b)                      # cỏ: cao; da, tóc, áo: thấp
a=np.clip((30-nd.gaussian_filter(key,.8))/18,0,1)
lab,n=nd.label(a>.5); big=1+np.argmax(nd.sum(a>.5,lab,range(1,n+1)))
m=lab==big
pad=Image.new('L',(im.shape[1],im.shape[0])); ImageDraw.Draw(pad).polygon([(297,608),(317,655),(274,731),(230,684)],fill=1)   # phù hiệu World Cup có mảng xanh
m|=np.asarray(pad)>0; hole,k=nd.label(nd.binary_fill_holes(m)&~m); size=nd.sum(hole>0,hole,range(1,k+1))
m|=np.isin(hole,1+np.where(size<3000)[0])   # chỉ lấp lỗ nhỏ; khe cỏ giữa tay và thân vẫn là nền
m=nd.binary_opening(m,iterations=2); near=nd.binary_dilation(m,iterations=1)
core=nd.binary_erosion(m,iterations=4); a=np.where(core,1,np.where(near,a,0))
a=nd.gaussian_filter(nd.grey_erosion(a,size=(5,5)),.7)
a[:,:330]=0   # cánh tay trái nằm sau ảnh tròn, bỏ để không lòi ra dưới
edge=~nd.binary_erosion(m,iterations=12)    # khử ám xanh ở viền
lim=np.maximum(r,b)*0.97; g2=np.where(edge,np.minimum(g,lim),g)
G=lambda c,k: 255*np.clip(c/255*k,0,1)**.86   # chỉ nâng sáng, bớt ám xanh của cỏ
out=np.dstack([G(r,1.12),G(g2,1.05),G(b,1.07),a*255]).clip(0,255).astype('uint8')
ys,xs=np.where(a>.5); print(xs.min(),xs.max(),ys.min(),ys.max())
p=Image.fromarray(out[:, :1240]); p=p.resize((p.width*2,p.height*2),Image.LANCZOS); 
c=p.convert('RGB').filter(ImageFilter.UnsharpMask(28,28,0)).filter(ImageFilter.UnsharpMask(3.2,130,2)); c.putalpha(p.getchannel('A')); p=c   # tăng tương phản cục bộ và độ nét, không thêm chi tiết giả
p.save(f'public/{J}/thumb/hero.png')
