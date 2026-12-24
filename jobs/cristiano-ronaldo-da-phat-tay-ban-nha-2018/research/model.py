"""Các phép thử trên mô hình đường bay: cú sút thật, bỏ xoáy, đường thẳng tới cùng điểm, cú sút chậm, đổi chút xoáy hoặc hướng.
Chạy: .venv/bin/python jobs/<slug>/research/model.py <S.pkl>; ghi remotion/geo.json."""
from geo import *
DT=.01
def shot(v,cl=CL,cs=CS,T=1.8):
    q=np.arange(0,T,DT); Z=fly(p0,v,cl,cs,CD,q); i=int(np.argmax(Z[:,1]<0)) or len(q)-1; return q[:i+1],Z[:i+1]
def at_y(Z,y): i=int(np.argmax(Z[:,1]<y)); a,b=Z[i-1],Z[i]; return a+(b-a)*(a[1]-y)/(a[1]-b[1])
def aim(goal,sp,cl,cs):      # tìm hướng để tới đúng điểm goal (X,Z ở vạch) với tốc độ sp
    def g(w): v=sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])]); q,Z=shot(v,cl,cs); e=at_y(Z,0); return [e[0]-goal[0],e[2]-goal[1]]
    w=least_squares(g,[0,.3],diff_step=1e-3).x; return sp*np.array([np.cos(w[1])*np.sin(w[0]),-np.cos(w[1])*np.cos(w[0]),np.sin(w[1])])
sp=np.linalg.norm(V0); q,Z=shot(V0); E=at_y(Z,0); say=lambda n,q,Z: print(f'{n:26s} vạch {len(q)*DT-DT:.2f} s X {at_y(Z,0)[0]:.2f} Z {at_y(Z,0)[2]:.2f} | qua rào X {at_y(Z,14.5)[0]:.2f} Z {at_y(Z,14.5)[2]:.2f} | đỉnh {Z[:,2].max():.2f}')
def turn(d): a=np.radians(d); c,s=np.cos(a),np.sin(a); return np.array([V0[0]*c-V0[1]*s,V0[0]*s+V0[1]*c,V0[2]])
if __name__=='__main__':
    print('cl %.3f cs %.3f'%(CL,CS),'lực ngang/trọng lượng lúc đầu %.2f'%(KD*sp*sp*abs(CS)/9.81),'xung lượng %.1f N.s'%(sp*.437),'lực TB (9 ms) %.0f N'%(sp*.437/.009),'động năng %.0f J'%(.5*.437*sp*sp))
    say('thật',q,Z); A={'real':Z}
    for n,v,cl,cs in (('bare',V0,CL,0),('direct',aim((E[0],E[2]),sp,CL,0),CL,0),('direct0',aim((E[0],E[2]),sp,0,0),0,0),('half',V0,CL,CS*.75),('out1',turn(1),CL,CS),('out-1',turn(-1),CL,CS),('out2',turn(2),CL,CS),('out-2',turn(-2),CL,CS),('far',aim((3.0,1.5),sp,CL,0),CL,0)):
        a,b=shot(v,cl,cs); say(n,a,b); A[n]=b
    for k in (.95,.9,.85,.8,.75,.7): a,b=shot(aim((E[0],E[2]),sp*k,CL,CS),CL,CS,2.2); say('tốc độ %.0f km/h'%(sp*k*3.6),a,b)
    up=V0*1.; up[2]*=1.05; a,b=shot(up); say('cao hơn 5%',a,b)
    J2=json.load(open(R/'research/cam.json')); r3=lambda a:np.round(a,3).tolist()
    out=dict(C=J2['C'],cam=J2['cam'],dt=DT,t0=T0,path=r3(Z),alt={k:r3(v) for k,v in A.items() if k!='real'},wall={k:r3(v) for k,v in wall.items()},gk={n:r3(v) for n,v in gk.items()},run=[r3(v) for _,v in run],pt={'moutinho':r3(P(98,240,458)),'guerreiro':r3(P(98,354,528)),'vazquez':r3(P(98,561,447)),'quaresma':r3(P(98,818,505)),'alba':r3(P(98,784,503))},rear=dict(k=float(x[6]),mc=float(x[7])))
    json.dump(out,open(R/'remotion/geo.json','w'),separators=(',',':')); print('k %.2f mc %.1f'%(x[6],x[7]))
