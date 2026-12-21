//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
F=x=>x<0?-x%W+sin(x):x>W?((int(x/W)+1)*W-x)+sin(x):x
strokeWeight(6)
for(T=-2;T<=2;T+=.001)
point(F((C=t*Math.cosh(T))+w),S=F(t*Math.sinh(T)+w)),
point(F(w-C),S)
++t}