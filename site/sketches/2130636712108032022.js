t=0
draw=_=>{B=blendMode
colorMode(HSB)
B(BLEND)
background(0,t++?.03:!createCanvas(W=720,W)+W)
B(ADD)
filter(BLUR)
for(x=0;x<W;x+=34)for(y=W;+y;y-=9)fill(x*9%360,y/9,99-y/15,.1)+arc(x+sin((x+y+t)/180)*30,y,68,9,A=noise(x/99,y/W-t/180,t/W)*99,A+1)}