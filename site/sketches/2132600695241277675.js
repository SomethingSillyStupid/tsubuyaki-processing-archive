//#つぶやきProcessing #p5js
t=0,N=51
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(T=0;T<TAU*N;T+=.01)
stroke(abs(360*cos((F=log(T*N))*N)),w,w),
strokeWeight(F/T+2),
point(w*cos(T/N-t/T)*sin(w*cos(T/N))*(Y=w*sin(T+t/T)+w)/W+w,Y)
++t}