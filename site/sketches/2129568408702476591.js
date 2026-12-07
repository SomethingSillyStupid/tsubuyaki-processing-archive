setup=()=>{
createCanvas(400,400);
background(0);
blendMode(ADD);
for(let k=0; k<800; k++){
let p = random(100);
fill(`hsl(from royalblue h s ${p})`);
ellipse(random(400),random(400),random(5,30),random(5,30));
}
}