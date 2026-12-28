setup=()=>{
createCanvas(400,400);
noStroke();
q=z=>abs(z-round((z)/800)*800);
f=0;
draw=()=>{
background(0);
r=400;
while(r--){
let d=(f*2+r*160.4)%800;
fill(255,200,64,255-d/4);
let t=TAU*r/400;
circle(q(200+d*cos(t)),q(200+d*sin(t)),8);
}
f++;
}
}