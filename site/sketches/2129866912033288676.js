//WIP ヴァザルリっぽいのを作りたい #つぶやきProcessing #p5js
t=0,d=13
draw=_=>{
createCanvas(W=(w=200)*2,W)
fill(0)
for(x=0;x<W;x+=d)for(y=0;y<W;y+=d)
push(),translate(x,y),(T=atan2(Y=y-w,X=x-w)+sin(t/w),M=mag(X,Y))<w?rotate(M*TAU/w+T):0,
rect(0,0,M/20),pop()
++t}