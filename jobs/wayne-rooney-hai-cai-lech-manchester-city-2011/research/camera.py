"""Dựng lại máy quay từ vạch sân và khung thành (kích thước chuẩn), dùng để đo mét từ footage.
Trục: X dọc vạch cầu môn (âm về phía Nani), Y từ cầu môn ra sân, Z lên trời. Đơn vị mét."""
import numpy as np
from scipy.optimize import least_squares
W3=np.array([(-20.16,16.5,0),(-20.16,0,0),(-9.16,0,0),(-9.16,5.5,0),(-3.66,0,0),(-3.66,0,2.44),(3.66,0,0),(3.66,0,2.44),(9.16,5.5,0),(9.16,0,0),(20.16,16.5,0),(-7.31,16.5,0),(7.31,16.5,0)])*[-1,1,1]
P={33:[(20,221),(685,138),(995,206),(793,239),(1179,244),(1181,117),(1457,303),(1462,165),(1470,404),(1700,355),(1512,697),(360,329),(868,492)],
   75:[(15,291),(765,204),(1103,281),(878,318),(1313,325),(1314,182),(1629,391),(1634,240),(1641,504),(1912,452),(1692,837),(401,417),(975,599)]}
def basis(pan,tilt,roll):
    f=np.array([np.cos(tilt)*np.cos(pan),np.cos(tilt)*np.sin(pan),np.sin(tilt)]); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    c,s=np.cos(roll),np.sin(roll); return c*r+s*u,-s*r+c*u,f
def proj(C,v,X):
    r,u,f=basis(*v[:3]); D=np.atleast_2d(X)-C; z=D@f; return np.c_[960+v[3]*1000*(D@r)/z,540-v[3]*1000*(D@u)/z]
def ray(C,v,p):
    r,u,f=basis(*v[:3]); q=f+(p[0]-960)/(v[3]*1000)*r+(540-p[1])/(v[3]*1000)*u; return q/np.linalg.norm(q)
def solve():
    best=None
    for d in (50,70,90):
        x0=[-d,30,15]+[np.radians(-20),np.radians(-12),0,2]*2
        g=lambda x: np.concatenate([(proj(x[:3],x[3+4*i:7+4*i],W3)-np.array(P[n])).ravel() for i,n in enumerate(P)])
        s=least_squares(g,x0,x_scale=[10,10,5]+[.1,.1,.05,.5]*2,loss='soft_l1',f_scale=2,max_nfev=800)
        if best is None or s.cost<best[0]: best=(s.cost,s.x,g(s.x))
    return best
if __name__=='__main__':
    c,x,e=solve(); print('sai số trung bình (điểm ảnh)',np.abs(e).mean().round(2),'lớn nhất',np.abs(e).max().round(1)); print('máy quay',x[:3].round(1)); print(np.degrees(x[3:6]).round(2),x[6],np.degrees(x[7:10]).round(2),x[10])
