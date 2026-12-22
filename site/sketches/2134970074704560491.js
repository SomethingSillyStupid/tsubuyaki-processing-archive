setup=_=>{
createCanvas(400,400);
background(0);
blendMode(ADD)
noStroke();fill(40,40,80);
for(let h=0;h<5;h++){
beginShape();
for(let k=0;k<400;k++){
r = 8*abs(k-round(k/50)*50);
t=TAU*k/400+h*TAU/40;
vertex(200+r*cos(t),200+r*sin(t));
}
endShape();
}
}