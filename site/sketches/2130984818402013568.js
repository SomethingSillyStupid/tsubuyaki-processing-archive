//WIP ちょっとキモチワルイ #つぶやきProcessing #p5js
t=0,d=20
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
strokeWeight(4)
f=(x,y,T,n,X,Y)=>n<1?0:(stroke((n*w)%360,w,w),line(x,y,X=x+d*cos(T),Y=y+d*sin(T)),f(X,Y,T-=PI/3,n-1),f(X,Y,T+=PI*5/6,n-1))
f(w,w,t/2,15)
++t}