//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
fill(0)
F=(x,y)=>[(R=(M=mag(x,y))>w?int(M/w)%2?w-M%w:M%w:M)*cos(T=atan2(y,x)-w/t*sin(t/51))+w,R*sin(T)+w]
for(x=-t;x<t;x++)for(y=-t;y<t;y++)abs(x*cos(U=y/5+t)-x*sin(U))%91<1?rect(...F(x,y),3):0
t=++t%460}