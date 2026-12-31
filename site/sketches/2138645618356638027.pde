float x,y,z,w=1280;
void setup(){size(1280,720);fill(-1);background(0);
for(y=0;y<720;y++)for(x=0;x<w;x++){z=x-160;if((z*64)%y==0)rect(x*4,y*4,2,2);}
textSize(30);String s ="To the Future and Beyond";text(s,w/2-textWidth(s)/2,190);}