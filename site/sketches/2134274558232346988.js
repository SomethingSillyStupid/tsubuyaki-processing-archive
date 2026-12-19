//尾びれの差 #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(720,720)+noStroke();background(190,230,220);scale(9)
for(k=2;k--;arc(x,y,16,18,k,TAU-k))for(fill(k*220,40+80*k,55),i=1;++i<14;)ellipse(x=k?19+3*i:61-3*i,y=22+36*k+i/2*sin(7*PI*t/150-i/3),r=i*(13-i)/4,i-4?r:21)}