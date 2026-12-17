f=0
draw=_=>{f++||noStroke(createCanvas(W=500,W))
background(0,20)
for(i=r=0;r<900;(W+=.79)<r+6||(W=(i+=.52)<r+6?r:i=r+=50))R=(r+f*6)%900,h=(R-(k=noise(i)*150))/2,X=cos(i),(Y=sin(i))<.88|h<0?circle(250+R*X,150+R*Y,40):rect(250+k*X+h*cos(W),150+k*Y+h*sin(W),9)}