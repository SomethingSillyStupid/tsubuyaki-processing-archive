//#つぶやきProcessing #p5js
t=0,d=40
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('slateblue')
strokeWeight(9)
for(x=i=0;x<W;x++,i++)
for(y=j=0;y<=W;y+=d,j++)
stroke(C=(((i-d/2)^(j-d/2))+t)%255,abs(255*cos(C/31)),9),
point(x,y+d-d*(sin(C/51+((x^y)%2?1.6:0))))
++t}