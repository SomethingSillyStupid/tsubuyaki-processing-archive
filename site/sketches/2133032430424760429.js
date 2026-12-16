//WIP #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
S=TAU
strokeWeight(3)
for(y=-S;y<S;y+=.6)
for(x=-S;x<S;x+=.01)
stroke((x*y+99)*3,w,w),
mag((X=x*w/S-sin(x*7)*w/7),(Y=sin(x*2)*60)+y*W/S-w)<w?point(X+w,Y+y*W/S):0
++t}