//今朝の夢にでてきた数式 #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
S=TAU*2
for(y=-S;y<S;y+=.1)
for(x=-S;x<S;x+=.05)
D=abs(sin(x)+sin(y)+sin(t/7)-sin(x+y+t/13)),
stroke(abs(D*W*2)%360,w,w),
D<1?point((x-D)*w/S+w,(y+D)*w/S+w):0
++t}