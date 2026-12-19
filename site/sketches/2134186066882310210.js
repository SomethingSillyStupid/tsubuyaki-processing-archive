//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
t||(N=random(6))
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
P=(x,n)=>(x<0?-1:1)*abs(x)**n
strokeWeight(4)
for(T=0;T<TAU;T+=.01)
point(F(t*P(cos(U=T*t),N)+w),F(t*P(sin(U),N)+w))
t=++t%(W*3)}