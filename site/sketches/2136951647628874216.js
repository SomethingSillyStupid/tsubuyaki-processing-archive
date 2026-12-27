//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
noStroke()
for(x=-w;x<w;x++)for(y=-w;y<w;y++)abs(x*cos(y/3)+y*sin(x*y/W/3)*2*sin(t/29))%w<17?(fill(y>0?'darkblue':'green'),rect(x+(y>0?3*sin(y+t/5):0)+w,y+w,3)):0
++t}