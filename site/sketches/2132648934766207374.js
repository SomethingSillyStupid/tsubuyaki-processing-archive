function setup() {
createCanvas(400,400);
x=150;
y=0;
u=0;
v=7.53903;
c=0.00252529;
background(255);
stroke('red');
strokeWeight(2);
draw=()=>{
if(frameCount<1001){
line(
200+x,
200+y,
200+(x += (u += -x*(81/64)*c)),
200+(y += (v += -y*c)));
}}
}