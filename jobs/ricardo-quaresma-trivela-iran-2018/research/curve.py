"""Quét lực ngang: với mỗi mức xoáy cho trước, đường bay khớp tốt nhất lệch bao nhiêu so với hình? Điểm qua vạch (X, Z, t) đọc từ góc sau lưng khung 468."""
from flight import *
from concurrent.futures import ProcessPoolExecutor
ball=gr(102,(814,336)); p0=np.array([ball[0],ball[1],.11]); END=np.array([2.6,2.05]); TC=1.10
ns=[n for n in B if n>=104]; ts=T(np.array(ns)); W=np.array([B[n] for n in ns])
def run(cs,sx=.25,st=.04):
    def res(u,full=False):
        X,_=fly(u[:3],u[3:6],u[6],cs if cs is not None else u[9],u[8],ts-u[7],1/100); e=np.array([proj(C,cam[n],x)[0] for n,x in zip(ns,X)])-W
        q=np.arange(.8,1.5,.02); Q,_=fly(u[:3],u[3:6],u[6],cs if cs is not None else u[9],u[8],q,1/100); i=max(1,int(np.argmax(Q[:,1]<0))); f=Q[i-1,1]/(Q[i-1,1]-Q[i,1]); z=Q[i-1]+(Q[i]-Q[i-1])*f; tc=q[i-1]+.02*f
        if full: return np.hypot(*e.T),z,tc
        return np.r_[e.ravel()/2.5,(u[:3]-p0)/[.4,.4,.05],u[6]/.2,(u[7]-T0)/.012,(u[8]-.22)/.05,(z[[0,2]]-END)/[sx,.1],(tc-TC)/st]
    s=least_squares(res,[*p0,17,-19,7.5,0,T0,.22]+([.1] if cs is None else []),max_nfev=60); e,z,tc=res(s.x,True); u=s.x; v=u[3:6]
    return cs,2*s.cost,e.mean(),np.linalg.norm(v)*3.6,np.degrees(np.arcsin(v[2]/np.linalg.norm(v))),u[8],u[6],tc,z,u[0]-u[3]/u[4]*u[1],(u[9] if cs is None else cs),u
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: O=list(ex.map(run,[None,-.1,0,.05,.1,.15,.2,.25,.3,.4]))
    for r in O: print('cs',r[0],'chi2 %.1f px %.2f v %.0f nâng %.1f cd %.2f cl %.2f t %.2f'%r[1:8],r[8].round(2),'ngắm thẳng X=%.1f'%r[9],'cs=%.2f'%r[10])
