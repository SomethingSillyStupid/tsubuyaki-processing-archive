function setup(){
createCanvas(400,400);
background(255);
noStroke();
fill(0);
const r = (t) => 4/sqrt(1+abs(cos(3*TAU*t))/3);
for(let i=0;i<600;i++){
const u=i/600;
const x = 200+40*r(u)*cos(TAU*u);
const y = 200+40*r(u)*sin(TAU*u);
circle(x,y,3)
}
}