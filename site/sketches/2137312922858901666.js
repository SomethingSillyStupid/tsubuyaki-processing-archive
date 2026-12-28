//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(x=-w;x<w;x++)for(y=-w;y<w;y++)mag(x,y)<w&&abs(D=sin(x/13)**sin(y/5)-sin(t+x/9+y/3))<1?(stroke(abs(D*W),w,w),point(x+w,y+w)):0
++t}