//#つぶやきProcessing #p5js
t=0,N=18
draw=_=>{
createCanvas(W=(w=200)*2,W)
t||(F=random(1,4))
blendMode(EXCLUSION)
for(i=0;i<=N;i++)for(j=0;j<=N;j++)
fill(['#dde4db','#e22faa','#bde1da'][int(abs(i^j-t/N+F))%3]),
circle(i*W*2/N+(j%2?W/N:0),j*W/N,W/N*F)
t=++t%99}