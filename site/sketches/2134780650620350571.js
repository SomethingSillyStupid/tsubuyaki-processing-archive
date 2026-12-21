//#つぶやきProcessing #p5js
t=0,C=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
F=x=>x<0?(C++,-x%W):x>W?(C++,(int(x/W)+1)*W-x):x
strokeWeight(31)
for(T=0;T<TAU;T+=.01)
stroke(['red','blue'][C%2])
point(F(t*cos(t/71)+w),F(t*sin(t/71)+w))
++t}