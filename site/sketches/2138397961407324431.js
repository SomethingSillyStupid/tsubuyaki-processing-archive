//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
P=(x,n)=>(x<0?-1:1)*abs(x)**n
for(x=-w;x<w;x++)for(y=-w;y<w;y++)(M=mag(x,y))<w&&abs(D=P(sin(x/7),cos(y/w))*sin(y/5+t/w))<1?(stroke(abs(M/D+t*13)%360,w,w),point(x+w,y+w)):0
++t}