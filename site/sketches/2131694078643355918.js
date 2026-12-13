//雪、ほどける格子 #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W)+frameRate(30);background(0);strokeWeight(6);s=sin(u=PI*t/300)**2
for(k=2340;k--;)j=k/45|0,a=max(0,s-k*k*PI%1)*32,stroke(a>1?W:'#8BE'),point((k%45+j%2/2)*16+4+a*cos(k*k+4*u),j*14+3+a*sin(k+6*u))}