//WIP ヴァザルリっぽいのを作りたい #つぶやきProcessing #p5js
t=0,d=12
draw=_=>{
createCanvas(W=(w=200)*2,W)
for(x=0;x<W;x+=d)for(y=0;y<W;y++)
strokeWeight(1+8*(1-mag(x-w,y-w)/w)),point(x,y)
++t}