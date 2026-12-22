//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
t++||colorMode(HSB)+noStroke(t=1e3)
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
for(R=0;R<t;R+=(t+1)/5)
for(T=0;T<TAU;T+=.005)
fill(F(R*cos(R/w+T+t/w))%360,w,w),
circle(F(R*cos(T)+w),F(R*sin(T)+w),8)
}