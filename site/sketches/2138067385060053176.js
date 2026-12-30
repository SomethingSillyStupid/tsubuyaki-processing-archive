//#つぶやきProcessing #p5js
t=0,P=[]
draw=_=>{
createCanvas(W=(w=200)*2,W)
F=x=>x<0?(P[T]++,-x%W):x>W?(P[T]++,W-x%W):x
C=['blue','red']
strokeWeight(30)
for(T=0;T<TAU;T+=w/(t+1))
isNaN(P[T])?P[T]=random([0,1]):0,
stroke(C[P[T]%2]),
point(F(t*cos(T*3)+w),F(t*sin(T*4)+w))
++t}