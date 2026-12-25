//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
t||(E=random(W))
fill(0)
F=(x,y)=>[(R=(M=mag(x,y))>w?int(M/w)%2?w-M%w:M%w:M)*cos(T=atan2(y,x))+w,R*sin(T)+w]
for(u=0;u<W;u+=.1)
rect(...F(u*cos(U=u*E+t/w),u*sin(U)),3)
t=++t%9}