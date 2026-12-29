t=0;
setup=_=>{
createCanvas(w=640,w);
noStroke();
colorMode(HSB,100);
background(0);
draw=_=>{
for(i=1;i<9;i++){
for(j=1;j<9;j++){
fill((i+j)*7,50+20*sin(t/PI),100);
a=t/159;
k=(j<i?j:j+1);
circle(80*i-40+40*sin(i*a), 80*j-40+40*sin(k*a), 2);
}}
t++;
}}