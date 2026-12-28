//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
L=(a,b)=>a*x+(1-x)*b
F=u=>u<0?-u%W:u>W?((int(u/W)+3)*W-u):u
C=(T,O)=>t*cos(T-2)+O
for(i=1;i<=3;i++)
for(x=0;x<1;x+=.001)
rect(F(L(C(E=i*(D=TAU/3),w),C(E-D,w))),F(L(C(E-1.6,w),C(E-D-1.6,w))),3)
t+=7}