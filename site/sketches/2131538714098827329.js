function setup() {
createCanvas(400,400);
x=100;y=0;u=0;v=5;
background(0);
noStroke();fill('tomato');
draw=()=>{
u += -x/400;
v += -y/400;
x += u;
y += v;
circle(200+x,200+y,4);
}
}