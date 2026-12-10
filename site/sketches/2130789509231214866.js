//#つぶやきProcessing #p5js
t=0
draw=_=>{
r=random
t||createCanvas(W=(w=200)*2,W)+colorMode(HSB)
f=(x,y,d,e,n)=>n<1?0:(stroke(180+r(-n*9,n*9),100-n,100-n)+strokeWeight(n),point(x,y),f(x+d,y+e,d,e,n-1),f(x+d,y-e,d,e,n-2))
f(r(W),r(W),r(-9,9),r(-9,9),17)
++t}