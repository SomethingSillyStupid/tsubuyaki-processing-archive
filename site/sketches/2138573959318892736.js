c=0
draw=_=>{createCanvas(W=720,W)
background(75)
noStroke(u=c++/50%9)
a=4.3*u/exp(u)
p=3*u*u
f=g=>360+d+70*(g(n)-v*g(p)*(1-cos(a)))
for(n=8640;n--;circle(f(cos),f(sin),k*2))k=n/360%12|0,v=cos(n-p),s=n>4319,d=s?15+42*(1+v)*sin(a):k*k/18,fill(s?9+k*6:276-k*21)}