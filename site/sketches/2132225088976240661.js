//村上春樹「羊男のクリスマス」のねじりドーナツ #つぶやきProcessing #p5js
t=0,R=99
draw=_=>{createCanvas(W=(w=200)*2,W)
for(T=0;T<TAU;T+=.01)strokeWeight(40+9*sin(T*34)),stroke(210+sin(T*32),160-31*cos(T*4),R),point((D=R/3*cos(T)*sin(3*T+t/71))+R,Y=R*sin(T)+w),point(300-D,Y)
++t}