setup=_=>{createCanvas(w=640,w);background(w);(h=blendMode)(DIFFERENCE);
stroke(5,2,2);for(f=0;f<90;f++){for(i=0;i<=w;i++){
line(i,2*w,i,200+f*6-240*noise(i/99,f));}}noStroke();fill(96);h(SCREEN);for(k=0;k<w;k++){circle(x=(u=random)(w),y=u(w),u(y/20));}}