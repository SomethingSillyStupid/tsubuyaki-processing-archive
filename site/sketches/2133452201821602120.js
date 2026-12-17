//#つぶやきProcessing #p5js
t=0,H=50,N=41
draw=_=>{createCanvas(W=(w=200)*2,W)+colorMode(HSB)
for(y=0;y<W;y+=H)for(T=0;T<TAU*N;T+=.01)
stroke(abs(W*cos(log(T*N)*N)+y)%80+280,w,w),
mag(X=w*cos(T/N+t/71),(Y=H*sin(T+t/71))+y-w)<180?point(X+H/3*sin((Y-y)/71)+w,Y+H*cos(X/71)+y):0
++t}