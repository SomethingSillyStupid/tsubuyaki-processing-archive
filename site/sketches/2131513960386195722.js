//近似式で円を描く #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
strokeWeight(4)
S=x=>x*(1-x*x/6) //sin()
C=x=>1-x*x/2 //cos()
for(T=0;T<PI/2;T+=.05)
point(w*C(T)+w,w*S(T)+w),
point(w-w*C(T),w*S(T)+w),
point(w-w*C(T),w-w*S(T)),
point(w*C(T)+w,w-w*S(T))
++t}