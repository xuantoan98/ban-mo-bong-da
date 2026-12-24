"""Dữ liệu vẽ đồ thị: tốc độ hai người, quãng đường sau cú chạm chân, các phép thử cú đẩy. Ghi remotion/extra.json. Chạy: .venv/bin/python -W ignore research/extra.py"""
from geo import *
N=np.arange(10,124); r2=lambda x: round(float(x),3)
sp=[[r2(T(n)-t0),r2(np.hypot(*vm(int(n)))),r2(np.hypot(*vo(int(n))))] for n in N]
a=rp(tft); b=np.array(u[:2]); e=(b-a)/np.hypot(*(b-a)); go=[[r2(T(n)-tft),r2((rp(float(T(n)))-a)@e),r2((fm(int(n))-a)@e)] for n in range(86,126)]
tt=np.linspace(tft,tsh,30); alt={str(k_):[[r2(z) for z in a+k_*(rp(t)-a)] for t in tt] for k_ in (.8,1.,1.2)}
json.dump(dict(sp=sp,go=go,alt=alt),open(R/'remotion/extra.json','w'),separators=(',',':'))
print('tốc độ',sp[::12]); print('đuổi',go[::5]); print({k_:v[-1] for k_,v in alt.items()})
