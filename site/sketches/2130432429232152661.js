//#つぶやきProcessing #p5js
t=0
draw=_=>{createCanvas(W=(w=200)*2,W)
for(R=w;R>99;R-=10)for(T=-PI,i=0,M=R!=150;T<PI;T+=M?.1:.35,i++)
fill([0,'red','green'][M?(1+int(R+T)%2):0]),
textSize(M?(30-R/w*3):50),
text([..."Season's Greetings"][i%18],R*cos(U=T+R/w+t/w)+w,R*sin(U)+w)
++t}