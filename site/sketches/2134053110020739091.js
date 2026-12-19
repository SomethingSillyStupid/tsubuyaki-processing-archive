//WIP #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
strokeWeight(3)
for(T=0;T<TAU;T+=.01)
point(F(t*cos(U=T*t)+w),F(t*sin(U)+w))
++t}