//#つぶやきProcessing #p5js
t=0,d=23
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('hotpink')
strokeWeight(13)
for(x=0;x<W;x+=d)
for(y=0;y<=W;y+=d)
stroke((C=800*sin(t/w)^mag(x-w,y-w))%255,W-C,G=abs(255*cos(C))),
point(C*sin(x+t/w)+w,C*sin(y+t/w)+w)
++t}