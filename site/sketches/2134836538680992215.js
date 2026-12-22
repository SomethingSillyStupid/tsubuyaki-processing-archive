function setup() {
createCanvas(1024,256);
background(0);
stroke(255);
strokeWeight(2);
let z=128;
for(let x=0;x<1024;x++){
let y=0;
for(let k=1;k<256;k*=2){
y+=abs(x-round(x/k)*k);
}
line(x,z,x,128-y);
z=128-y;
}
}