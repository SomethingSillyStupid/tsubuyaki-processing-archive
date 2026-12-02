//「頭の体操」にこういうのがあった #つぶやきProcessing #p5js
t=0
draw=_=>{
createCanvas(W=(w=200)*2,W)
colorMode(HSB)
noStroke()
textAlign(CENTER,CENTER)
translate(w,w)
for(U=0;U<PI;U+=PI/3)
push(),
rotate(R=U+t/w),
scale(3,34),
text("我思う故に我あり",0,0),
pop()
++t}