//#つぶやきProcessing #p5js
t=0
draw=_=>{
r=random
t||createCanvas(W=(w=200)*2,W)+noFill(a=r(PI),b=a+r(1,PI),d=TAU/(b-a))
R=t=>[w*cos(t)+w,w*sin(t)+w]
circle(w,w,W)
;[A,B]=R(a)
;[C,D]=R(b)
line(A,B,C,D)
line(w,w,C,D)
;[a,b]=[b,(b+(b-a))%TAU]
t=++t>d*40?0:t}