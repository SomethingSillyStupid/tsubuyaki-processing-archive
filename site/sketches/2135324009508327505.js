setup=_=>{
createCanvas(400,400);
background(0);
noStroke();
v=x=>abs(x-round(x/80)*80);
for(let h=50;h>0;h--){
fill(255,4*h,200);
beginShape();
for(let k=0;k<400;k++){
r=v(v(k)+13)*h/10;
t=TAU*k/400;
vertex(200+r*sin(t),200+r*cos(t));
}
endShape();
}
}