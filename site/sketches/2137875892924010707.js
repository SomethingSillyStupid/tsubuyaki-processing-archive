s="@ཟőՕх߽߽хՕőཟ";
setup=_=>{
createCanvas(480,480);
noStroke();
r=sqrt(3);
applyMatrix(r,1,r,-1,-480,250);
for(let x=0;x<96;x++){
for(let y=0;y<96;y++){
if(s.charCodeAt(y%12)&(1<<(x%12))){
fill(220,y*3,x*2);
}else{
fill(255);
}
square(x*5,y*5,6);
}
}
}