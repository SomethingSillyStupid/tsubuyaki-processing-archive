//紅白 #つぶやきProcessing #p5js
setup=_=>createCanvas(720,720)+frameRate(30)
draw=_=>{background(16);translate(360,360);noFill();for(i=180;i--;){rotate(PI/90);a=(t=frameCount%300*PI/150)+i*PI/30;stroke(255,g=i%2*255,g);bezier(0,295,330*sin(a),330*cos(a),280*cos(2*a+t),0,0,90)}}