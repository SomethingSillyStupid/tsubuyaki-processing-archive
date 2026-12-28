//#つぶやきProcessing #p5js
t=0,P=1e3
draw=_=>{
createCanvas(W=(w=200)*2,W)
t||(M=int(random(9)))
F=u=>u<0?-u%W:u>W?((int(u/W)+1)*W-u):u
strokeWeight(8)
for(T=0;T<TAU;T+=.001)point(X=F((R=P*sin(t/P*TAU)+t/10*sin(T*M))*cos(T+t/w)+w),Y=F(R*sin(T+t/w)+w))
t=++t%P}