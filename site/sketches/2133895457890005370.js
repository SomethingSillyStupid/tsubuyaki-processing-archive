//灯台下暗し #つぶやきProcessing #p5js
t=0
draw=_=>{t++||createCanvas(W=720,W);background(18,30,64);s=170*sin(11*PI*t/150)
for(d of[-1,1])fill(246,214,120),triangle(360,180,W-W*d,90+d*s,W-W*d,230+d*s);fill(238);for(i=19;i--;)rect(328+(i>13)*(i*t*7%35-17),150+30*i,64+(i<1)*20,29)}