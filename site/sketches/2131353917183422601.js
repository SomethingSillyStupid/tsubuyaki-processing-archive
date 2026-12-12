//雪は天から送られた手紙 中谷宇吉郎 #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
f=(x,y,d,T,n,X,Y)=>n<1?0:(line(x,y,X=x+d*cos(T),Y=y+d*sin(T)),f(X,Y,d*.7,T,n-1),f(X,Y,d*.4,T-(E=.8+t/w),n-1),f(X,Y,d*.4,T+E,n-1))
for(T=0;T<TAU;T+=1.05)
f(w,w,60,T-1.6,7)
++t}