//#つぶやきProcessing #p5js
t=0,W=(w=200)*2
draw=_=>{
(T=t%W)||createCanvas(W,W)
for(i=1;i<100;i++)
stroke(t/4,i%20?(W-t/9):w,i),
mag(D=i*T*T/w/w,T)<W/1.2?(point(w+D,W-T),point(w-D,W-T)):0
++t}