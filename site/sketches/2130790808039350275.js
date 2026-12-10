//ヴァザルリ風 #つぶやきProcessing #p5js
t=0,d=20
draw=_=>{createCanvas(W=(w=200)*2,W)
g=createGraphics(W,W)
g.textSize(62).scale(2,3).textStyle(BOLD).text('HAPPY',0,90)
for(x=0;x<W;x++)for(y=0;y<W;y++)stroke((M=int(x/d+t%w/13)%2)?g.get(x,y)[3]?W:0:w),
point(x+(M?1:0)*d/3,y)
++t}