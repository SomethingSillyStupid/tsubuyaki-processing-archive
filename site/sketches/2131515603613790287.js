//ブロッコリの凝縮 #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
strokeWeight(3)
f=(x,y,d,T,n,X,Y)=>n<1?0:(stroke(t%w,w,9),line(x,y,X=x+d*cos(T),Y=y+d*sin(T)),f(X,Y,d*.76,T-=(E=PI/3+t/w),n-1),f(X,Y,d*.76,T+=2*E,n-1))
f(w,300,80,-PI/2,12)
++t}