//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
F=x=>x<0?-x%W:x>W?((int(x/W)+1)*W-x):x
strokeWeight(6)
d=t/log(t/W+1)/2+1
for(x=-d;x<d;x+=1)for(y=-d;y<d;y+=1)
abs(x**2+y**2&t*t)<3?point(F(x+w),F(y+w)):0
++t}