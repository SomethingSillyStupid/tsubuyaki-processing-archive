function setup() {
createCanvas(400,400);
background(0);
noStroke();
blendMode(ADD);
fill(90,140,50);
for(let i=0; i<20000; i++){
t = random(TAU);
r = 200*pow(random(), 0.24)/sqrt(1+abs(cos(3*t))/3);
circle(200+r*cos(t),200+r*sin(t),3);
}
}