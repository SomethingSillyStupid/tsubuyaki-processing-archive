//#つぶやきProcessing #p5js
t=0,N=40
draw=_=>{createCanvas(W=(w=200)*2,W)
blendMode(DIFFERENCE)
for(i=0;i<N;i++)for(j=0;j<N;j++)fill((T=(I=i-20)**2+(J=j-20)**2+t/3)%13<7?'cyan':'red'),rect(i*9,j*9,9),fill((T-2*I*J)%7<3?'lime':'purple'),triangle(x=i*9+9,y=j*9,x-9,y+9,x+9,y+9)
++t}