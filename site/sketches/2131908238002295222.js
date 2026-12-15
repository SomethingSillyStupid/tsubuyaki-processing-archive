//絨毯柄大量生産 #つぶやきProcessing #p5js
t=0,N=18
draw=_=>{createCanvas(W=(w=200)*2,W)
t||(F=random(2,3))
blendMode(EXCLUSION)
for(i=0;i<=N;i++)for(j=0;j<=N;j++)fill(['#30e45b','#e22faa','#1de1da'][int(abs(i+j-t/N+F))%3]),
circle(i*W*2/N+(d=j%2?W/N:0),j*W/N+d/2,W/N*F)
t=++t%99}