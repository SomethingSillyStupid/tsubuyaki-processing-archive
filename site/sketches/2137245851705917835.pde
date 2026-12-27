float t,i,r,q,u,w=512,x,y;
void setup(){size(1280,720);noStroke();}
void draw(){t+=.01;fill(0,20);rect(0,0,1280,720);fill(0,w,0);
for(i=w;i>0;i--){u=i*w+t;r=q*sin(u)+9;q=5+3*cos(i);
rect(x=640+q*cos(u)/r*w,y=360+(4+cos(t))*sin(i)/r*w,r,r);}}