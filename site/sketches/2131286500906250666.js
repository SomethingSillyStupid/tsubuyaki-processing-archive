//#つぶやきProcessing #p5js
t=0,d=30
draw=_=>{
t||createCanvas(W=(w=200)*2,W)+colorMode(HSB)
f=(x,y,n)=>n<1?0:(stroke((n*w)%360,w,w),rect(x,y,2),f(x+(D=d*cos(T=atan2(y-w,x-w)+PI/5+t/w)),y+d*sin(T),n-1),f(x+D,y+d*sin(-T),n-1))
f(210,w,9)
f(w,210,9)
f(190,w,9)
f(w,190,9)
++t}