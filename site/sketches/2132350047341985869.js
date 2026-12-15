//#つぶやきProcessing #p5js
t=0,d=99
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
t||(F=random(9))
strokeWeight(4)
for(x=0;x<W;x+=2)for(y=0;y<W;y+=4)
stroke((abs((D=sin(y/d*7*TAU))+(E=sin(x/w*F*TAU)))*70)+F*40,w,w),
point(x,y+D*d*E*sin(t/91))
t=++t%182}