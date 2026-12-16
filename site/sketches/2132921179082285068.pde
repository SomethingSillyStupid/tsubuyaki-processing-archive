int g=120,s,t,x,y;
void setup(){size(720,720);stroke(0,255,0);}
void draw(){
t++;background(0);scale(720/g);
for(y=0;++y<g;){s=y-t;for(x=0;++x<g;){if((t+abs(pow((x+y-t)&(x-y+t),7.2)))%1023<109)point(x,y);}}}