//#つぶやきProcessing #p5js
t=0,d=40
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('cyan')
strokeWeight(9)
for(x=0;x<W;x++)
for(y=0;y<=W;y+=d)
stroke(C=((x^y)+t)%255,w-C,abs(W*cos(C/31))),
point(x,y+d-d*tan((C+x-y)/17))
++t}