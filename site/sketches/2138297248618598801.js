setup=_=>{createCanvas(640,640);background(0);z=0;(t=translate)(w=315,600);
u=(d,a)=>{(r=rotate)(a);z++;stroke(c=w-z*18,w,c/4);line(0,0,0,-d/4);t(0,-d/4);
if(d>5)u(d*.8,.06);t(0,d*.1);if(d>9)u(d*4/9,-1);if(d>9)u(d*4/9,1);t(0,d*.15);z--;r(-a);};u(480,0);}