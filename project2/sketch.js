let angle = 0;

function setup() {
  createCanvas(800, 800);
  angleMode(DEGREES);
}

function draw() {
  background(20);

  translate(width / 2, height / 2);

  stroke(60);
  strokeWeight(1);
  noFill();
  
  circle(0, 0, 120);
  circle(0, 0, 180);
  circle(0, 0, 260);
  circle(0, 0, 340);
  circle(0, 0, 460);
  circle(0, 0, 580);
  circle(0, 0, 680);
  circle(0, 0, 760);

  noStroke();

  fill(255, 204, 0);
  circle(0, 0, 80);

  push();
  rotate(angle * 4.1);
  translate(60, 0);
  fill(170, 170, 170);
  circle(0, 0, 12);
  pop();

  push();
  rotate(angle * 1.6);
  translate(90, 0);
  fill(255, 180, 50);
  circle(0, 0, 20);
  pop();

  push();
  rotate(angle * 1.0);
  translate(130, 0);
  fill(0, 150, 255);
  circle(0, 0, 25);

  push();
  rotate(angle * 5);
  translate(22, 0);
  fill(200);
  circle(0, 0, 8);
  pop();
  
  pop();

  push();
  rotate(angle * 0.5);
  translate(170, 0);
  fill(255, 100, 50);
  circle(0, 0, 18);
  pop();

  push();
  rotate(angle * 0.2);
  translate(230, 0);
  fill(200, 150, 100);
  circle(0, 0, 48);
  pop();

  push();
  rotate(angle * 0.07);
  translate(290, 0);
  
  stroke(200, 180, 150);
  strokeWeight(5);
  noFill();
  ellipse(0, 0, 65, 20);
  
  noStroke();
  fill(230, 210, 150);
  circle(0, 0, 40);
  pop();

  push();
  rotate(angle * 0.03);
  translate(340, 0);
  fill(150, 220, 255);
  circle(0, 0, 30);
  pop();

  push();
  rotate(angle * 0.01);
  translate(380, 0);
  fill(50, 100, 255);
  circle(0, 0, 28);
  pop();

  angle += 1;
}