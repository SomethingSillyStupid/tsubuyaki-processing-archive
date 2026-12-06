//#つぶやきProcessing #p5js
t=0,d=23
draw=_=>{
createCanvas(W=(w=200)*2,W)
background('navy')
strokeWeight(29)
for(x=0;x<W;x+=d)
for(y=0;y<=W;y+=d)
stroke(C=31*log(mag(x-w,y-w)+t/51),255-C,B=abs(255*cos(C/91))),
point(C*cos(T=C+B)+w,C*sin(T)+w)
++t}