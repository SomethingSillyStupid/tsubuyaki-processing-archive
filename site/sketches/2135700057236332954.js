//#つぶやきProcessing #p5js
t=0,P=[]
draw=_=>{
createCanvas(W=(w=200)*2,W)
strokeWeight(5)
for(T=0;T<TAU;T+=.6)
P.push([(R=((D=int(t/w)%2)?w:0)-t%w)*cos(U=(D?-t/2:t)*.3+T+R)+w,R*sin(U)+w]),P.length>w*20?P.shift():0
P.map(B=>point(B[0],B[1]))
++t}