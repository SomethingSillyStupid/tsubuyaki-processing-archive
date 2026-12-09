//#つぶやきProcessing #p5js
t=0,d=20
draw=_=>{
createCanvas(W=(w=200)*2,W)
textSize(60)
textStyle(BOLD)
fill(0)
for(x=0;x<W;x+=d)for(y=0;y<W;y++)
rect(x+((y>110&&y<310)?d/2:0),y,d/2)
scale(2,4)
text("WIP ヴァザルリっぽいのを作りたい".slice(int(t/13)%19),0,75)
++t}