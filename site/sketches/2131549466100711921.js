//#つぶやきProcessing #p5js
t=0,T=0,x=y=w=200,D=.6
draw=_=>{
frameRate(9)
r=random
createCanvas(W=w*2,W)
background('indigo')
fill(W,W,0)
t%3?circle(x,y,40):arc(x,y,40,40,T+D,T-D)
r()<.1?T+=r(TAU):0
x+=5*cos(T),y+=5*sin(T)
x=x<0?(T=-T,-x):x>W?x-W:x
y=y<0?(T=-T,-y):y>W?y-W:y
++t}