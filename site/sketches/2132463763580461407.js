t=0
draw=_=>{colorMode(HSB)
B=blendMode
B(BLEND)
background(M=1,t++?.1:!createCanvas(W=720,W)+W)
B(ADD)
filter(BLUR)
for(d=20;d<W+!(M+=6);d+=20)for(r=0;r<M;r++)fill(d/1.5,80,W,.5)+circle(cos(R=TAU/M*r+r*int(t/60))*d+360,sin(R)*d+360,noise(d/99-t/99)**3*50)}