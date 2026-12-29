//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(x=-w;x<w;x++)for(y=-w;y<w;y++)mag(x,y)<w&&abs(D=sin(x/3)+cos(y/7)-sin(x/5+y/7))<1?(stroke(abs(x+y+D*W)%360,w,w),point(x*cos(y/47+t/7)+w,y*sin(x/41+t/7)+w)):0
++t}