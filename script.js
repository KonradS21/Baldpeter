function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(255,242,0);
  fill (250, 182,166)
  noStroke()
  rect(50,200,300,200)
  
  ellipse(150, 250, 210, 250);
  stroke(0)
  strokeWeight(5)
  rect(50,200,300,200)
  ellipse(230, 180, 250, 250);
  noStroke()
  rect(55,195,292,80)
  stroke(0)
  strokeWeight(5)
  
  ellipse(150,280,50)//chin
  ellipse(190,280,50)//chin
  fill(255,255,255)
  ellipse(150,110,50)//eye
  ellipse(220,110,50)//eye
  ellipse(150,110,5)//pupil
  ellipse(220,110,5)//pupil
  fill (250, 182,166)
  ellipse(160,150,50,40)//nose
  line(195,110,175,110)//glasses
  
  noStroke()
  rect(140,195,100,80)
  ellipse(190,150,40)
  
  stroke(0)
  strokeWeight(5)
  line(140,245,120,220)
  line(120,220,140,200)
  
  line(120,180,110,190)
  beginShape()
    vertex(110,190)
    vertex(140,200)
    vertex(190,195)
    vertex(240,183)
    vertex(260,170)
  endShape()
  line(255,165,270,180)
  ellipse(310,110,30)
  ellipse(310,110,10)
  beginShape()
    vertex(50,200)
    vertex(60,180)
    vertex(75,160)
    vertex(100,140)
    vertex(115,130)
    
  endShape()
  noStroke()
  ellipse(313,113,15)
  ellipse(303,123,15)
  
  rect(98,150,10,50)
  ellipse(113,153,35)
  ellipse(270,303,105)
  ellipse(223,320,50)
  
  

  
  
}
