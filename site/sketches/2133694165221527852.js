//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
strokeWeight(S=PI)
for(y=-S;y<S;y+=.02)
for(x=-S;x<S;x+=.02)
D=abs(sin(x)*cos(y)*sin(t/7)*sin(x*y*t/17)),
stroke(abs(D*W)%360,w,w),
D>.1&&D<1?point((x-D)*w/S+w,(y+D)*w/S+w):0
++t}