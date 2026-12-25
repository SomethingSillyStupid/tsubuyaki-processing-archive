//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
t||(E=random(9))
fill(0)
F=(x,y)=>[(R=(M=mag(x,y))>w?int(M/w)%2?w-M%w:M%w:M)*cos(T=atan2(y,x))+w,R*sin(T)+w]
for(S=0;S<TAU;S+=.01/log(t+1))rect(...F(t*cos(S*E+t/w),t*sin(S+t/w)),3)
t=++t%W}