//#つぶやきProcessing #p5js
t=0,d=40
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('maroon')
strokeWeight(9)
for(x=0;x<W;x++)
for(y=0;y<=W;y+=d)
stroke(9,C=((x^y)+t)%255,abs(W*cos(C/31))),
point(x,y+d-d*(sin(C/51+((x^y)%2?1.6:0))))
++t}