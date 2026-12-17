//図書館 #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W)+frameRate(30);background(W,240,220);noStroke()
for(b=840;b-=120;fill(0),rect(0,b,W,-9))for(x=0;x<b;x+=w+3)k=x*b*PI%60+40,w=k%9+5,s=sin(t*TAU/300+k)-k%7,fill(s>0?[220,50,90]:0),rect(x,b,w,-k-max(s,0)*40)}