//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(x=-w;x<w;x++)for(y=-w;y<w;y++)mag(x,y)<w&&abs(D=sin(x/3)*cos(y/7)-sin(x/5+y/7))<1?(stroke(abs((x+y)*D+t*31)%360,w,w),point((R=mag(x,y))*sin(U=x/41+y/57)+w,R*cos(U)+w)):0
++t}