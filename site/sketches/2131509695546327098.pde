int g=120,s,t,x,y;
void setup(){size(720,720);stroke(0,255,0);}
void draw(){
t++;t%=g*2;background(0);scale(720/g);
for(y=0;++y<g;){s=y-t;for(x=0;++x<g;){if(pow((s+x)&(s-x),t)%8096<1024){point(x/2,y);point(g-1-x/2, y);}}}}