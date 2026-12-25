//#つぶやきProcessing #p5js
t=0,P=[]
draw=_=>{createCanvas(W=(w=200)*2,W)
t++%w||(F=random(9))
strokeWeight(4)
for(T=0;T<TAU;T+=.2)P.push([(R=((D=int(t/w)%2)?w:0)-t%w)*cos(U=(D?-t*F:t)*R/W+T*F)+w,R*sin(U)+w]),P.length>w*40?P.shift():0
P.map(B=>point(B[0],B[1]))}