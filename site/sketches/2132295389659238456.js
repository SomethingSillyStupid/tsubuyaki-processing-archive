//流星群の放射点 #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W)+frameRate(30);background(0);strokeWeight(2)
for(k=600;k--;)p=(t/300*(1+k%3)+k*.618)%1,r=p*p*800+k%9*30,c=r*cos(a=k**4),s=r*sin(a),stroke(k%7?p*400:'#FEC'),line(x=220+c,y=160+s,x-c*.4,y-s*.4)}