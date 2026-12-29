float a,k=-5,o;
void setup(){size(720,720);stroke(-1);}
void draw() {
background(0);o+=k;if(o<0||o>width)k*=-1;
for(a=o;a<width-2;a+=5){line(2,a,width-2-a+2,0);line(width-2-a+2,0,width+2,width-2-a);line(width+2,width-2-a,a+2,width-2);line(a+2,width-2,2,a);}}