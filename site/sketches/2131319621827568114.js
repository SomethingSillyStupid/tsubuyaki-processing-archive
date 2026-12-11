//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
strokeWeight(4)
f=(x,y,d,T,n,X,Y)=>n<1?0:(stroke((n*t)%360,w,w),line(x,y,X=x+d*cos(T),Y=y+d*sin(T)),f(X,Y,d*.8,T-=PI*sin(t/w+n),n-1),f(X,Y,d*.8,T+=PI*sin((t+x)/w),n-1))
f(w,300,80,-1.6,7)
++t}