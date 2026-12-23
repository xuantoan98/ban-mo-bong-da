"""Dựng lại máy quay toàn cảnh (khung F2 0-58) từ vạch sân và khung thành theo luật, dùng để đo mét từ footage.
Trục: X dọc vạch cầu môn (âm về phía Carvajal và cột cờ góc xa), Y từ cầu môn ra sân, Z lên trời. Đơn vị mét."""
import numpy as np
from scipy.optimize import least_squares
N=dict(postF=(3.66,0,0),topF=(3.66,0,2.44),postN=(-3.66,0,0),topN=(-3.66,0,2.44),gaF=(9.16,0,0),gaC=(9.16,5.5,0),gaN=(-9.16,5.5,0),paF=(20.16,0,0),paN=(-20.16,16.5,0),spot=(0,11,0),dN=(-7.31,16.5,0),dF=(7.31,16.5,0),flag=(34,0,0))
# gaC (góc vạch 5,5 m phía xa) bị cầu thủ Juventus che nên không dùng làm mốc
N={k:(-x,y,z) for k,(x,y,z) in N.items()}
P={0:dict(postF=(356,500),topF=(353,317),gaF=(598,447),gaN=(65,705),paF=(985,350),paN=(235,1045),spot=(893,628),dN=(970,787),dF=(1562,583),flag=(1388,253)),
  32:dict(postF=(426,478),topF=(424,273),postN=(27,570),topN=(18,352),gaF=(680,420),gaN=(102,702),paF=(1125,314),paN=(292,1079),spot=(1018,620),dN=(1090,800),dF=(1765,570),flag=(1575,205)),
  58:dict(postF=(528,481),topF=(524,258),postN=(95,581),topN=(88,342),gaF=(803,420),gaN=(180,723),paF=(1287,304),dN=(1250,833),flag=(1788,185))}
def basis(pan,tilt,roll):
    f=np.array([np.cos(tilt)*np.cos(pan),np.cos(tilt)*np.sin(pan),np.sin(tilt)]); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    c,s=np.cos(roll),np.sin(roll); return c*r+s*u,-s*r+c*u,f
def proj(C,v,X):
    r,u,f=basis(*v[:3]); D=np.atleast_2d(X)-C; z=D@f; return np.c_[960+v[3]*1000*(D@r)/z,540-v[3]*1000*(D@u)/z]
def ray(C,v,p):
    r,u,f=basis(*v[:3]); q=f+(p[0]-960)/(v[3]*1000)*r+(540-p[1])/(v[3]*1000)*u; return q/np.linalg.norm(q)
def solve(P=P):
    best=None
    for x in (45,65,85):
        for y in (15,35):
            x0=[x,y,18]+[np.radians(190),np.radians(-14),0,2.2]*len(P)
            g=lambda q: np.concatenate([(proj(q[:3],q[3+4*i:7+4*i],[N[k] for k in P[n]])-np.array(list(P[n].values()))).ravel() for i,n in enumerate(P)])
            s=least_squares(g,x0,x_scale=[10,10,5]+[.1,.1,.05,.5]*len(P),loss='soft_l1',f_scale=2,max_nfev=600)
            if best is None or s.cost<best[0]: best=(s.cost,s.x,g(s.x))
    return best
if __name__=='__main__':
    c,x,e=solve(); print('sai số TB (px)',np.abs(e).mean().round(2),'lớn nhất',np.abs(e).max().round(1),'| máy quay',x[:3].round(1))
    i=0
    for n in P:
        for k in P[n]: print(n,k,e[i:i+2].round(1),end='; '); i+=2
        print()
