t=0
draw=_=>{t++||createCanvas(W=720,W)
colorMode(HSB)
background(d=0,.03)
H=360
for(;d<540;d+=40)for(r=0;r<TAU;r+=PI/48)stroke(r*57,9,W)+line(cos(r)*(D=(A=d+t%40)+(L=noise(r*W,(d-int(t/40)*40)/W)>.5?20:-20))+H,sin(r)*D+H,cos(R=r+PI/16)*(D=A-L)+H,sin(R)*D+H)}