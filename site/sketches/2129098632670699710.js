//#つぶやきProcessing #p5js
t=0,P=[]
draw=_=>{
r=random
t++||createCanvas(W=(w=200)*2,W)
textSize(30)
t<600?P.push([r(W),r(W),r(TAU)]):text("Season's Greetings 2026",30,w)
P.map(B=>(line(x=B[0],y=B[1],x+(d=min(45,t/17))*cos(B[2]),y+d*sin(B[2])),stroke(y,x,d)))}