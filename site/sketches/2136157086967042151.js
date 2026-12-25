w=640;
setup=_=>{
createCanvas(w,w);
background(0);
}
draw=_=>{
k=m=>(noise(m)*2*w)%w;blendMode(ADD);
for(i=0;i<w;i++){p=(r=random)(w)|0;q=r(w)|0;a=k(p);b=k(p+w);c=k(q);d=k(q+w);m=exp(-mag(a-c,b-d)/35);if(m<.01){m=0}stroke(50*m,30*m,10*m);line(a,b,c,d)}}