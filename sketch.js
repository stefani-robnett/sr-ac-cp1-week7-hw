let x; let y; let angle = 0; 
let r= 300;

function setup() {
  createCanvas(600, 640);
  angleMode(DEGREES);
}

function draw() {
  background(220);
  angle = map(mouseY, 0, width, 0, -360)
  x = r*cos(angle)
  y = r*sin(angle)
  translate(width/2, height/2)

  // red ellipse
  fill(255,0,0)
  ellipse(x, y, 20, 20)

  // white ellipse
  fill(255)
  ellipse(x, 0, 20, 20)

  // yellow ellipse
  fill(255, 244, 94)
  ellipse(0, y, 180, 180)

  line(-2*r,0, 2*r, 0)
  // line(0, -r, 0, r)



}