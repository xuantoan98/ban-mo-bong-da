"""Các phép tính cho lời dẫn: góc che, tầm nhìn thủ môn, đường thẳng thay thế, thời gian trễ của bàn tay, thử thay đổi. Chạy sau shot.py, geo.py."""
from geo import *
CDs=(.15,.2,.25,.3); W2=3.66; SH=.25
def par(cd): x=np.array(S['S'][str(cd)]); return x[8:14]
def path(v,cl,cs,cd,T=1.5): q=np.arange(0,T,.004); return q,fly(S['p0'],v,cl,cs,cd,q,1/250)
def aty(q,Z,Y): i=int(np.argmax(Z[:,1]<=Y)); a=(Z[i-1,1]-Y)/(Z[i-1,1]-Z[i,1]); return q[i-1]+a*(q[i]-q[i-1]),Z[i-1]+a*(Z[i]-Z[i-1])
deg=lambda b,p: np.degrees(np.arctan2(p[0]-b[0],b[1]-p[1]))
def cover(b,p,hw=SH): d=np.hypot(p[0]-b[0],p[1]-b[1]); a=deg(b,p); w=np.degrees(np.arctan(hw/d)); return a-w,a+w
if __name__=='__main__':
    for nm,b,o in (('lúc giằng co (81)',ball[81],ot[81].mean(0)),('khung 100',ball[100],ot[100].mean(0)),('lúc sút (113)',ball[113],np.array([-2.13,21.67]))):
        g=(deg(b,(-3.66,0)),deg(b,(3.66,0))); print(nm,'khung thành %.1f..%.1f = %.1f độ'%(*g,g[1]-g[0]),'Otamendi che %.1f..%.1f'%cover(b,o),'vai 60 cm, tay dang 1 m: %.1f..%.1f'%cover(b,o,.5),'bắp chân/chân dang 45cm','cách %.2f'%np.hypot(*(o-b[:2])))
    tg,mz=np.array([-3.35,17.4]),np.array([-2.36,15.63])
    b=ball[113]; print('Tagliafico che',cover(b,tg),'Mandzukic',cover(b,mz))
    # thủ môn
    GKP={84:((1022,309),(1032,310)),112:((1051,305.5),(1071,311)),122:((1027.5,307),(1057,313)),126:((1002,310),(1031,315.5)),130:((976,312.5),(996,315.5))}
    gk={n:np.mean([P(n,*z)[:2] for z in v],0) for n,v in GKP.items()}; print('GK giữa hai chân',{n:(round(float(tt(n)),2),v.round(2).tolist()) for n,v in gk.items()})
    for cd in CDs:
        u=par(cd); q,Z=path(u[:3],u[3],u[4],cd); t0,E=aty(q,Z,0); t2,H=aty(q,Z,2.0); n1,n2=(int(np.argmax(Z[:,1]<=y)) for y in (17.4,15.63)); sp=np.linalg.norm(u[:3])
        out=q[(Z[:,0]<-3.66)&(Z[:,1]>0)]; v2=np.linalg.norm(np.diff(Z[(q>t2-.02)&(q<t2+.02)],axis=0).mean(0))/.004
        print('\ncd',cd,'v %.0f km/h'%(sp*3.6),'vạch %.3f s X %.2f Z %.2f'%(t0,E[0],E[2]),'ngang tay (Y=2) %.3f X %.2f Z %.2f, tốc độ %.0f km/h'%(t2,H[0],H[2],v2*3.6),'ngoài cột tới %.2f s, xa nhất %.2f m'%(out.max(),-3.66-Z[:,0].min()),'lực ngang/P %.2f'%(KD*sp*sp*abs(u[4])/9.81))
        print('  cách Tagliafico %.2f, Mandzukic %.2f'%(tg[0]-Z[n1,0],mz[0]-Z[n2,0]),'cao %.2f %.2f'%(Z[n1,2],Z[n2,2]))
        def aim(k,cs):
            def g(w): v=k*sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])]); e=aty(*path(v,u[3],cs,cd),0)[1]; return [e[0]-E[0],e[2]-E[2]]
            w=least_squares(g,[0.03,.2],diff_step=1e-3).x; return k*sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])])
        a,B=path(aim(1,0),u[3],0,cd); m1,m2=(int(np.argmax(B[:,1]<=y)) for y in (17.4,15.63)); print('  sút thẳng cùng điểm: tới %.3f s'%aty(a,B,0)[0],'cách Tagliafico %.2f cao %.2f, Mandzukic %.2f'%(tg[0]-B[m1,0],B[m1,2],mz[0]-B[m2,0]))
        a,B=path(u[:3],u[3],0,cd); print('  bỏ xoáy: X %.2f'%aty(a,B,0)[1][0])
        if cd in (.2,.25):
            for k in (.97,.95,.94,.92,.9): a,B=path(aim(k,u[4]),u[3],u[4],cd); print('   tốc độ %.0f km/h: ngang tay trễ thêm %.3f s'%(sp*k*3.6,aty(a,B,2)[0]-t2))
            for tt_ in np.arange(0,.72,.06):
                g=np.r_[np.interp(tt_,[tt(n) for n in gk if n>84],[v[0] for n,v in gk.items() if n>84]),np.interp(tt_,[tt(n) for n in gk if n>84],[v[1] for n,v in gk.items() if n>84]),1.5]; z=Z[int(tt_/.004)]; r=[]
                for nm,p,hw in (('Tag',tg,.25),('Man',mz,.25),('Ota',np.array([-2.13,21.67]),.25)):
                    if z[1]>p[1]: f=(p[1]-g[1])/(z[1]-g[1]); r.append('%s tia lệch %.2f cao %.2f'%(nm,g[0]+f*(z[0]-g[0])-p[0],g[2]+f*(z[2]-g[2])))
                print('   t %.2f'%tt_,z.round(2),r)
    print('chân cản Otamendi khung 115,116 ở Y 21.3:',[ony(n,p,21.3)[[0,2]].round(2).tolist() for n,p in ((115,(418,397)),(116,(421,396.5)))],'ở Y 20.8',[ony(n,p,20.8)[[0,2]].round(2).tolist() for n,p in ((115,(418,397)),(116,(421,396.5)))])
    ns=sorted(ball); print('bóng: 48-81 xê dịch %.2f m trong %.2f s'%(max(np.hypot(*(ball[a]-ball[81])[:2]) for a in (48,51,54,57,66,69,72,75,78)),TT(81)-TT(48)))
    for a,b_ in ((84,98),(84,113),(98,113),(84,90),(100,113)): print('bóng %d-%d: %.2f m trong %.2f s'%(a,b_,np.hypot(*(ball[b_]-ball[a])[:2]),TT(b_)-TT(a)))
    for a,b_ in ((81,98),(100,110),(98,110)): print('Ota %d-%d: %.2f m trong %.2f s'%(a,b_,np.hypot(*(ot[b_].mean(0)-ot[a].mean(0))),TT(b_)-TT(a)))
    print('Modric 84-113 %.2f m'%np.hypot(*(mf[113].mean(0)-mf[84].mean(0))))
    sp=30.8; print('xung lượng %.1f, lực 9ms %.0f N, động năng %.0f J'%(sp*.437,sp*.437/.009,.5*.437*sp**2))
