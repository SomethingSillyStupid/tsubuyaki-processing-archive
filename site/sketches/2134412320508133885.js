//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
strokeWeight(6)
for(x=-w;x<w;x+=8)for(y=-w;y<w;y+=8)
point(F(t/w*(X=x*cos(T=t/w)-y*sin(T))+w),F(t/w*(Y=x*sin(T)+y*cos(T))+w)),
stroke(abs(X+Y)%360,w,w)
++t}