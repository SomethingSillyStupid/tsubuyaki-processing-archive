function setup() {
createCanvas(512,512);
background(0);
strokeWeight(2);
const v=(a,x)=>abs(x-round(x/a)*a);
for(let x=0;x<=512;x++){
let y=0;
for(let k=1;k<=512;k*=2){
y+=v(k,x);
}
stroke(x/4,x/2,x);
line(x,512,x,512-y);
}
}