//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
F=(x,y)=>abs(eval('x**2'+[..."+-&^"][abs(int(t/51))%4]+'y**2'))
strokeWeight(6)
for(x=-w;x<w;x+=4)for(y=-w;y<w;y+=4)
stroke(F(x,y)%360,w,w),
F(x,y)%15<3?point(x+w,y+w):0
++t}