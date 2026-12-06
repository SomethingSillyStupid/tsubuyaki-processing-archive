//WIP ヴァザルリっぽいのを作りたい #つぶやきProcessing #p5js
t=0,d=12
draw=_=>{
createCanvas(W=(w=200)*2,W)
strokeWeight(d)
for(x=0;x<W;x+=d)for(y=0;y<W;y+=d)
D=(66-mag(X=x-w,Y=y-w)/w),T=atan2(Y,X)+t/w,
point(x+abs(D*cos(T)),y+abs(D*sin(T)))
++t}