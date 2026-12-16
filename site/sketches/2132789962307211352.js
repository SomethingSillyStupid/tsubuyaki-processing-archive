//水 #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W)+frameRate(30);background(0);strokeWeight(4);u=TAU*t/300
for(k=9e3;k--;)a=sin(q=(x=k%180*4)*.02+(y=k/180*14)*.006+u)+sin(x*.006-y*.018-u)+sin(x*.012+y*.013+u),stroke(a>2.4?'#4DC':a*55+90),point(x,y+9*sin(q+a))}