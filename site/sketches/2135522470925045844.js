//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
F=(x,y)=>abs(eval('x*x'+[..."+-*/&^"][abs(int((x*x&y*y)/w+t/91))%6]+'y*y'))
strokeWeight(5)
for(x=-w;x<w;x+=4)for(y=-w;y<w;y+=4)
stroke(F(x/6,y/6)%360,w,w),
abs(F(x,y)&W)>w?point(x+w,y+w):0
++t}