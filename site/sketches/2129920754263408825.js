//WIP ヴァザルリっぽいのを作りたい #つぶやきProcessing #p5js
t=0,d=12
draw=_=>{
createCanvas(W=(w=200)*2,W)
strokeWeight(d/2)
for(x=0;x<W;x+=d)for(y=0;y<W;y++)
D=17*log(mag(X=x-w,Y=y-w)),T=atan2(Y,X)+t/w,
point(x+D*cos(U=T+D/d),y+D*sin(U))
++t}