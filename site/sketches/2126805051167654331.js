//#つぶやきProcessing #p5js
t=0,N=53
draw=_=>{createCanvas(W=(w=200)*2,W)
d=W/N
for(i=0;i<=2*N;i++)fill((K=int(i/2+t/37))%2?'#B22222':'#3CB371'),
quad(x=i*d,0,x+d,0,0,y=i*d+d,0,y-d)
for(i=0;i<=N;i++)for(j=0;j<N;j++)fill((K*i+j)%7?'purple':'yellow'),i%2&&j%2?rect(i*d,j*d,d):0
++t}