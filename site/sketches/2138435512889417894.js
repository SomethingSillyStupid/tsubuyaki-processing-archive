//#つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)+colorMode(HSB)
textSize(S=90)
T=min(W,t%800)/W
push()
translate(99,w)
scale(1,1-T)
text("2026",0,S-T)
pop()
push()
translate(99,w+S)
scale(1,T)
fill(random(360),w,w)
text("2027",0,T)
pop()
++t}