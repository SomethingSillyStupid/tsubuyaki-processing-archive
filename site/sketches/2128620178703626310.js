//A variant #つぶやきProcessing #p5js
t=0,d=51
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('skyblue')
strokeWeight(13)
for(x=0;x<W;x++)
for(y=0;y<=W;y+=d)
stroke((C=(((x-w)-(y-w))+t)%W)%255,W-C,G=abs(W*cos(C/3))),
point(x+x^C,y+y^C)
++t}