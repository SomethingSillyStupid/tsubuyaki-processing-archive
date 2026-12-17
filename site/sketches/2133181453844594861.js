//トマト熟す #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W)+frameRate(30);background(0);strokeWeight(2);u=TAU*t/300
for(k=2e3;k--;)x=k**3*PI%1*W,y=k*k*PI%1*W,s=sin(u+(x+y)/180),a=k*PI%7*(1-s),stroke(s>.7?[200,40,30]:s*50+130),line(x,y,x+14*cos(a),y+14*sin(a))}