function setup(){
createCanvas(640,640);
noStroke();
const L=5*sqrt(3);
for(let y=0;y<48;y++){
for(let x=0;x<13;x++){
for(let i=8;i>0;i--){
if(i%2){
  fill(255);
}else{
  fill(45,76,116);
}
circle(x*60+(y%2)*30, y*L*2, L*i);
}
}
}
}