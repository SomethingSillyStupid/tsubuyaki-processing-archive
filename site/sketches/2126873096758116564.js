//#つぶやきProcessing #p5js
t=0,N=20
draw=_=>{
createCanvas(W=(w=200)*2,W)
d=W/N
for(i=0;i<N;i++)for(j=0;j<N;j++)
fill((J=(i-N/2)*(j-N/2)%7+t/11)%11>9?'lime':'orange'),
rect(i*d,j*d,d),
fill(J%11<7?'purple':'gold'),
triangle(x=(i+1)*d,y=j*d,x-d,y+d,x+d,y+d)
++t}