/************************************************
 1. mouse:
    - 마우스 클릭: 눈을 감고 입을 모아서 하트를 발사함
    - 마우스 이동: 눈동자가 마우스를 따라감
 2. keyboard:
    - 스페이스바: 볼이 빨개짐
    - 1, 2, 3, 4: 배경색 변경
    - p: 복싱 글러브로 얼굴을 타격함
************************************************/
let eyeX = 0, shakeWeight = 0, punchPauseTimer = 0, hY = 0, hAlpha = 0;
let isBlinking = false, isBlushing = false, isPunching = false;
let bgColor = "#2C3E50";  
let fistY, fistGoalY = 700;       
function setup() {
  createCanvas(400, 600);
  hY = -100;
}
function mouseMoved() { 
  eyeX = map(mouseX, 0, width, -5, 5); 
}
function mousePressed() { 
  isBlinking = true; 
  hY = 395; 
  hAlpha = 255; 
}
function mouseReleased() { 
  isBlinking = false; 
}
function keyPressed() {
  if (keyCode === 32) { isBlushing = !isBlushing; } 
  else if (key === '1') { bgColor = "#2C3E50"; } 
  else if (key === '2') { bgColor = "red"; } 
  else if (key === '3') { bgColor = "hotpink"; } 
  else if (key === '4') { bgColor = "blue"; } 
  else if (key === 'v') {saveGif('mySketch', 10);}
  else if (key === 'p') { 
    if (!isPunching) { 
      isPunching = true;
      fistY = 700;
      fistGoalY = 240; 
      punchPauseTimer = 0; 
    }
  }
}
function draw() {
  background(bgColor); 
  let dx = 0;
  let dy = 0;
  if (shakeWeight > 0.1) {
    dx = random(-shakeWeight, shakeWeight);
    dy = random(-shakeWeight, shakeWeight);
    shakeWeight *= 0.9; 
  } else {
    shakeWeight = 0;
  }
  stroke('#1a1a1a'); 
  strokeWeight(3); 
  strokeJoin(ROUND);
  fill('#222222'); 
  rect(30+dx, 460+dy, 340, 200, 60); 
  fill('#f4e6d1'); 
  noStroke();
  rect(145+dx, 340+dy, 110, 120); 
  triangle(145+dx, 460+dy, 255+dx, 460+dy, 200+dx, 540+dy); 
  stroke('#1a1a1a'); 
  line(145+dx, 340+dy, 145+dx, 460+dy); 
  line(255+dx, 340+dy, 255+dx, 460+dy); 
  noStroke(); 
  fill('#e3cba8'); 
  triangle(145+dx, 400+dy, 255+dx, 400+dy, 200+dx, 455+dy); 
  stroke('#1a1a1a'); 
  fill('#111111');
  triangle(140+dx, 460+dy, 70+dx, 600+dy, 200+dx, 540+dy); 
  triangle(260+dx, 460+dy, 330+dx, 600+dy, 200+dx, 540+dy); 
  fill('#f4e6d1'); 
  ellipse(75+dx, 270+dy, 40, 80); 
  ellipse(325+dx, 270+dy, 40, 80);
  noFill(); 
  stroke('#1a1a1a'); 
  strokeWeight(6); 
  arc(60+dx, 285+dy, 18, 18, PI/2 + radians(30), PI*1.5 + radians(30)); 
  arc(64+dx, 302+dy, 18, 18, PI/2 + radians(30), PI*1.5 + radians(30)); 
  arc(340+dx, 285+dy, 18, 18, -PI/2 - radians(30), PI/2 - radians(30)); 
  arc(336+dx, 302+dy, 18, 18, -PI/2 - radians(30), PI/2 - radians(30)); 
  stroke('#a0a0a0'); 
  strokeWeight(3);
  arc(60+dx, 285+dy, 18, 18, PI/2 + radians(30), PI*1.5 + radians(30)); 
  arc(64+dx, 302+dy, 18, 18, PI/2 + radians(30), PI*1.5 + radians(30)); 
  arc(340+dx, 285+dy, 18, 18, -PI/2 - radians(30), PI/2 - radians(30)); 
  arc(336+dx, 302+dy, 18, 18, -PI/2 - radians(30), PI/2 - radians(30)); 
  stroke('#1a1a1a'); 
  strokeWeight(3); 
  fill('#f4e6d1');
  arc(200+dx, 240+dy, 220, 300, PI, TWO_PI); 
  arc(200+dx, 240+dy, 220, 400, 0, PI); 
  if (isBlushing) {
    noStroke(); 
    fill(255, 100, 100, 120); 
    ellipse(135+dx, 285+dy, 45, 25); 
    ellipse(265+dx, 285+dy, 45, 25); 
  }
  stroke('#1a1a1a'); 
  strokeWeight(7);
  line(110+dx, 215+dy, 175+dx, 220+dy); 
  line(290+dx, 215+dy, 225+dx, 220+dy); 
  if (isBlinking || punchPauseTimer > 0) { 
    strokeWeight(4);
    if (punchPauseTimer > 0) { 
        fill('#e74c3c'); 
        noStroke();
        for (let i = -1; i <= 1; i += 2) {
            beginShape();
            vertex(200 + i * 70 + dx, 240 + dy);
            vertex(200 + i * 50 + dx, 245 + dy);
            vertex(200 + i * 60 + dx, 255 + dy);
            vertex(200 + i * 40 + dx, 260 + dy);
            vertex(200 + i * 60 + dx, 265 + dy);
            vertex(200 + i * 50 + dx, 275 + dy);
            endShape();
        }
    } else {
        line(125+dx, 252+dy, 165+dx, 252+dy); 
        line(235+dx, 252+dy, 275+dx, 252+dy);
    }
  } else {
    strokeWeight(3); 
    fill(255);
    arc(147+dx, 251+dy, 65, 20, 0, PI, CHORD);
    arc(253+dx, 251+dy, 65, 20, 0, PI, CHORD); 
    fill('#1a1a1a');
    arc(150+eyeX+dx, 252+dy, 18, 18, 0, PI, CHORD); 
    arc(250+eyeX+dx, 252+dy, 18, 18, 0, PI, CHORD);
  }
  strokeWeight(6); 
  stroke('#1a1a1a');
  line(110+dx, 248+dy, 185+dx, 254+dy); 
  line(290+dx, 248+dy, 215+dx, 254+dy);
  strokeWeight(3);
  noFill();
  line(200+dx, 260+dy, 195+dx, 335+dy); 
  line(195+dx, 335+dy, 210+dx, 340+dy); 
  strokeWeight(4);
  if (isBlinking || punchPauseTimer > 0) { 
    fill('#e74c3c'); 
    stroke('#8e1d1d');
    ellipse(200+dx, 395+dy, 15, 8); 
  } else {
    noFill(); 
    stroke('#1a1a1a');
    line(170+dx, 390+dy, 230+dx, 390+dy); 
    strokeWeight(2); 
    line(185+dx, 400+dy, 215+dx, 400+dy); 
  }
  noStroke(); 
  fill('#1a1a1a'); 
  circle(155+dx, 410+dy, 5); 
  if (hAlpha > 0) {
    hY -= 4;
    hAlpha -= 8;
    fill(231, 76, 60, hAlpha); 
    noStroke();
    let s = 10; 
    ellipse(200-s/2+dx, hY+dy, s, s); 
    ellipse(200+s/2+dx, hY+dy, s, s); 
    triangle(200-s+dx, hY+s/4+dy, 200+s+dx, hY+s/4+dy, 200+dx, hY+s*1.2+dy); 
  }
  noStroke(); 
  fill('#222222');
  ellipse(200+dx, 160+dy, 280, 190); 
  ellipse(130+dx, 140+dy, 110, 150); 
  ellipse(90+dx, 190+dy, 70, 120);   
  ellipse(270+dx, 140+dy, 110, 150); 
  ellipse(310+dx, 190+dy, 70, 120);  
  triangle(200+dx, 80+dy, 60+dx, 250+dy, 120+dx, 160+dy);
  triangle(200+dx, 80+dy, 340+dx, 250+dy, 280+dx, 160+dy);
  stroke('#1a1a1a');
  strokeWeight(3);
  noFill();
  arc(200+dx, 160+dy, 280, 190, PI, TWO_PI); 
  strokeWeight(2); 
  line(180+dx, 100+dy, 140+dx, 160+dy); 
  line(160+dx, 110+dy, 100+dx, 190+dy);
  line(220+dx, 100+dy, 260+dx, 160+dy);
  line(240+dx, 110+dy, 300+dx, 190+dy);
  if (isPunching) {
    fistY = lerp(fistY, fistGoalY, 0.3);
    if (abs(fistY - fistGoalY) < 5) {
      if (fistGoalY < 400) { 
        if (punchPauseTimer == 0) shakeWeight = 20; 
        punchPauseTimer++; 
        if (punchPauseTimer > 10) fistGoalY = 700; 
      } else { 
        isPunching = false; 
        punchPauseTimer = 0; 
      }
    }
    let fX = 200 + dx;
    let fY = fistY + dy;
    noStroke();
    fill('#e74c3c');
    ellipse(fX, fY, 120, 120);
    ellipse(fX - 40, fY + 20, 50, 70);
    fill('#f5f5f5');
    rect(fX - 45, fY + 50, 90, 40, 5);
    fill('#1a1a1a');
    rect(fX - 45, fY + 65, 90, 10);
  } 
}