function setup(){
 createCanvas(800,400);
 r = 2.3561702666;
 c = 0.0022205468;
 y=0;
 v=7.06829279;
 background(0);
 t=0;
 draw=()=>{
  noStroke();
  fill(255);
  circle(2*t, 200-y, 4);
  y += (v += -c*y);
  t++;
  if(t>400){ noLoop(); }
 }
}