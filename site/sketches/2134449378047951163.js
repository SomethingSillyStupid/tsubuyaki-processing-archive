//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
N=8,d=TAU/N
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
L=(a,b)=>a*x+b*(1-x)
strokeWeight(6)
for(T=d;T<=TAU;T+=d)for(x=0;x<1;x+=.01)
point(F(L(t*cos(T)+w,t*cos(T-d)+w)),F(L(t*sin(T)+w,t*sin(T-d)+w)))
++t}