function setup() {
  createCanvas(400,400);
  background(0);
  noStroke();
  blendMode(ADD);
  fill(160,80,40);
  for(let i=0; i<20000; i++){
const r = pow((random(pow(200,4.5))),2/9);
const t = random(TAU);
circle(
200+r*cos(t),
200+r*sin(t),
3
);
}
}