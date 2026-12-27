t=0
draw=_=>{t++||createCanvas(W=720,W)
colorMode(HSB)
Z=noise
background((T=Z(int(t/60)))*W%360,60,60)
stroke(W)
strokeWeight(9)
for(y=0;y<739;y+=18)for(x=0;x<739;x+=18)line(x-27,y+(N=(x>360?-1:1)*(y>360?-1:1)*(Z(x/18-20.5,y/18-20.5)>T?18:-18))-9,x+9,y-N-9)}