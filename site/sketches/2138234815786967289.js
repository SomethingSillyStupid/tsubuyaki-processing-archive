//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(x=-w;x<w;x++)for(y=-w;y<w;y++)mag(x,y)<w&&abs(D=sin(x/31-t/71)-cos(y/17)-tan(x/5-y/7))<1?(stroke(abs((x+y)*D+t*13)%360,w,w),point(x+w,y+w)):0
++t}