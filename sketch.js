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

  // red ellipse: orbits the yellow ellipse on a timer (independent of the mouse)
  // The orbit path is an ellipse (120 on its short axis, 240 on its long axis)
  // tilted 45° so the long axis runs diagonally: upper right <-> lower left.
  // It speeds up when close to the yellow ellipse and slows down at the far
  // ends of the orbit, like a comet.

  // shared clock: milliseconds since the sketch started
  let t = millis()

  // steady clock: degrees per millisecond -> ~45°/sec on average
  let baseAngle = t * 0.045

  // speed variation: bends the steady clock so it rushes through the short
  // axis and lingers at the long-axis ends. Bigger = more dramatic.
  // (keep below ~28, or the orbit will briefly run backwards)
  let speedVariation = 20
  let orbitAngle = baseAngle + speedVariation * sin(2 * baseAngle)

  // orbit radius along the short axis
  let orbitRX = 120

  // orbit radius along the long axis
  let orbitRY = 240

  // point on an upright (untilted) ellipse
  let ex = orbitRX * cos(orbitAngle)
  let ey = orbitRY * sin(orbitAngle)

  // tilt the ellipse diagonally
  let tilt = 45
  let redX = 0 + ex * cos(tilt) - ey * sin(tilt)   // centered on yellow's x (0)
  let redY = y + ex * sin(tilt) + ey * cos(tilt)   // centered on yellow's y

  fill(255,0,0)
  ellipse(redX, redY, 80, 80)

  // white ellipse: same path as before (sliding back and forth along the
  // horizontal line, between -r and r), but driven by its own timer
  // instead of the mouse. Different speed than red so they stay out of sync.
  let whiteAngle = t * 0.01          // degrees per millisecond -> ~60°/sec
  let whiteX = r * cos(whiteAngle)
  fill(255)
  ellipse(whiteX, 0, 20, 20)

  // yellow ellipse
  fill(255, 244, 94)
  ellipse(0, 0.8 * y, 180, 180)

  line(-2*r,0, 2*r, 0)
  // line(0, -r, 0, r)



}