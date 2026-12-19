function setup(){
createCanvas(400,400);
background(0);
noStroke();
blendMode(ADD);
fill(120,40,10);
for(let i=0; i<30000; i++){
r = 150*pow(random(), 0.05);
if(random()<0.5){r=22500/r}
t = random(TAU);
circle(200+r*cos(3*t),200+r*sin(2*t),3);
}
}