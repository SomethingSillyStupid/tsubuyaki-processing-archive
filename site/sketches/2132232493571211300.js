//#つぶやきProcessing #p5js
t=0,D=30
draw=_=>{frameRate(3)
r=_=>random(-8,8)
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
strokeWeight(4)
for(y=0;y<W;y+=D)for(x=0;x<W;x+=8)stroke((M=mag(x-w,y-w)+13*r())%360,w,w),
M&&mag((X=x-25+r())-w,(Y=y+D+r())-w)<180?line(x+r(),y+r(),X,Y):0
++t}