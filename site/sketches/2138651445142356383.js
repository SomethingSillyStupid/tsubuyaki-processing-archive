//#つぶやきProcessing #p5js
t=0,P=[]
draw=_=>{
t||createCanvas(W=(w=200)*2,W)
background(0,7)
fill('gold')
if(!t)for(i=0;i<99;i++)P.push(i*16)
P.map(T=>rect((R=t<w?0:min(W,t-w))*cos(T)+w,R*sin(T)+max(w,W-t),8))
if(t>W)textSize(40),text('2027',150,w)
++t}