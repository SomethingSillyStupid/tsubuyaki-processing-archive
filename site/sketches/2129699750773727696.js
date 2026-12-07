//WIP ヴァザルリっぽいのを作りたい #つぶやきProcessing #p5js
t=0,d=20
draw=_=>{
createCanvas(W=(w=200)*2,W)
fill(0)
for(x=0;x<W;x+=d)for(y=0;y<W;y+=d)
push(),translate(x,y),(T=atan2(Y=y-w,X=x-w)+sin(t/w),M=mag(X,Y))<w?rotate(T+M):0,
rect(T-M/d,T+M/d,d/2),pop()
++t}