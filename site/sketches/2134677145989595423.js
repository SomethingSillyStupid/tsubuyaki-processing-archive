function setup(){
createCanvas(400,400);
a=800;
u=x=>a*abs(x/a-round(x/a));
r=0;
draw=_=>{
(b=blendMode)(SCREEN);
background(80,40,20);
b(BLEND);
noStroke();
fill(0);
c=200;
for(k=0;k<a;k+=2){
circle(u(c+r*(u(k)-c)),u(c+r*(u(k-c)-c)),4);
}
r+=0.01;
}
}