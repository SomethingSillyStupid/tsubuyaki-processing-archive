//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
strokeWeight(8)
for(T=0;T<TAU;T+=.01)
stroke(F(t*T)%360,w,w),
point((R=F(t*cos(T)+w)/2)*cos(U=F(t*sin(T)+w)/37-.71)+w,R*sin(U)+w)
++t}