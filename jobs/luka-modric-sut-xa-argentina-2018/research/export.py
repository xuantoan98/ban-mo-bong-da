"""Xuất tọa độ sân và đường bay cho phần dựng hình: remotion/geo.json. Chạy sau shot.py, geo.py.
.venv/bin/python jobs/<slug>/research/export.py"""
from model import *
CD=.25; DT=.02
if __name__=='__main__':
    u=par(CD); sp=np.linalg.norm(u[:3]); q,Z=path(u[:3],u[3],u[4],CD); E=aty(q,Z,0)[1]
    def aim(k,cs):
        def g(w): v=k*sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])]); e=aty(*path(v,u[3],cs,CD),0)[1]; return [e[0]-E[0],e[2]-E[2]]
        w=least_squares(g,[0.03,.2],diff_step=1e-3).x; return k*sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])])
    cut=lambda Z: [[round(float(c),3) for c in p] for p in Z[::int(DT/.004)][:52]]
    k5=1-5/(sp*3.6); alt=dict(straight=cut(path(aim(1,0),u[3],0,CD)[1]),nospin=cut(path(u[:3],u[3],0,CD)[1]),slow=cut(path(aim(k5,u[4]),u[3],u[4],CD)[1]))
    mean=lambda d: {str(n):[round(float(c),3) for c in v.mean(0)] for n,v in d.items()}
    gk={84:((1022,309),(1032,310)),112:((1051,305.5),(1071,311)),122:((1027.5,307),(1057,313)),126:((1002,310),(1031,315.5)),130:((976,312.5),(996,315.5))}
    out=dict(C=C.tolist(),cam={str(n):[round(float(x),6) for x in v] for n,v in cam.items()},t0=round(float(T0),4),dt=DT,path=cut(Z),alt=alt,cross=[round(float(x),3) for x in E],
        ball={str(n):[round(float(c),3) for c in p] for n,p in ball.items()},ota=mean(ot),otaf={str(n):[[round(float(c),3) for c in p] for p in v] for n,v in ot.items()},mod=mean(mf),
        gk={str(n):[round(float(c),3) for c in np.mean([P(n,*z)[:2] for z in v],0)] for n,v in gk.items()},glove={str(n):[round(float(c),3) for c in ony(n,GL[n],1.5)] for n in GL},tag=[-3.35,17.4],man=[-2.36,15.63])
    json.dump(out,open(R/'remotion/geo.json','w'),separators=(',',':'))
    for k in ('ball','ota','mod','gk','glove'): print(k,out[k])
    print('t0',T0,'cross',E.round(2),'slow',[round(float(aty(np.arange(0,1.04,.02),np.array(alt[k]),0)[0]),3) for k in ('slow','straight','nospin')])
