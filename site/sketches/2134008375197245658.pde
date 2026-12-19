int g=120,s,t,x,y;
void setup(){size(720,720);stroke(0,255,0);}
void draw(){
t++;t%=g*2;background(0);scale(720/g);
for(x=0;++x<g;){s=x-t;for(y=0;++y<g;){if(pow((s+y)^(s-y), 2+t) % 8096 < 555)point(x,y);}}}