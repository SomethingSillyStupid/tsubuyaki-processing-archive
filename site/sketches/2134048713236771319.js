//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
S=TAU,U=W/S
for(y=-S;y<S;y+=.6)
for(x=-S;x<S;x+=.01)
(M=mag((X=x*U-sin(x*7+t/31)*w/7),(Y=sin(x*7)*60)+y*U-w))<w?(strokeWeight((O=M%99)<2?8:3),stroke((x*y+99-O)*3,w,w),point(X+w,Y+y*U)):0
++t}