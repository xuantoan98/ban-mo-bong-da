"""Quả bóng trong góc rộng (tâm vệt mờ, tọa độ 1280x720) và mô hình bay. Nguồn 50 hình/giây lấy mẫu về 30: bước lặp 0,04-0,04-0,02 giây (đo từ nhịp lia máy: bước n -> n+1 ngắn khi n chia hết cho 3)."""
from camera import *
AB={115:(379.8,409.8),116:(431,394.5),117:(477.5,379.7),118:(499.8,373),119:(544.5,360),120:(588.3,348.5),121:(607.7,345),122:(647,335.3),123:(683.8,326.5),124:(700.7,322.8),125:(734,315.7),126:(764,310),127:(779,307),128:(807.5,302.6),129:(834.6,298.4),130:(846.6,297.3),131:(870,294),132:(893,291.8),133:(903.2,291),134:(922.3,290.5),135:(939.5,290.3),136:(948.8,290),140:(1000,295.5),141:(1012.9,298),142:(1016,299),143:(1029,301),144:(1040.5,306.6)}
AB={n:(x*1.5,y*1.5) for n,(x,y) in AB.items()}
TT=lambda n:.1*((n-1)//3)+.04*((n-1)%3)
KD=.5*1.2*np.pi*.11**2/.437
def fly(p,v,cl,cs,cd,ts,h=1/200):
    p,v=np.array(p,float),np.array(v,float); out=[]; t=0
    def acc(v): s=np.linalg.norm(v)+1e-9; e=v/s; sd=np.cross(e,[0,0,1]); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(sd,e); return KD*s*s*(-cd*e+cl*up+cs*sd)-np.array([0,0,9.81])
    for q in ts:
        while t<q-1e-9: d=min(h,q-t); m=v+acc(v)*d/2; p=p+m*d; v=v+acc(m)*d; t+=d
        out.append(p.copy())
    return np.array(out)
J=json.load(open(R/'research/cam.json')); C=np.array(J['C']); cam={int(a):np.array(v) for a,v in J['cam'].items()}
def gr(n,p,z=0): r=ray(C,cam[n],p); return C+r*(z-C[2])/r[2]
P=lambda n,x,y,z=0: gr(n,(x*1.5,y*1.5),z)
def ony(n,p,Y): r=ray(C,cam[n],(p[0]*1.5,p[1]*1.5)); return C+r*(Y-C[1])/r[1]      # tia cắt mặt phẳng cách vạch cầu môn Y mét
