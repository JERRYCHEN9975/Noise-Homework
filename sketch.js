
class Mover {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.t = random(1000);
    this.col = col;
    this.size = random(2, 5);
  }

  update() {
  
    this.x += map(noise(this.t), 0, 1, -2, 2);
    this.y += map(noise(this.t + 200), 0, 1, -2, 2);
    this.t += 0.01;
  }

  show() {
    noStroke();
    fill(this.col);
    ellipse(this.x, this.y, this.size, this.size);
  }
}


let movers = [];

function setup() {
  createCanvas(800, 900);
  background(180, 210, 255); 
  
  createDoraemonPattern();
}


function createDoraemonPattern() {
  let centerX = width / 2;
  let centerY = height * 0.45;

 
  for (let i = 0; i < 500; i++) {
    let angle = random(TWO_PI);
    let radius = 250 + random(-5, 5);
    let x = centerX + cos(angle) * radius;
    let y = centerY + sin(angle) * radius;
    movers.push(new Mover(x, y, color(80, 150, 255, 120)));
  }


  for (let i = 0; i < 400; i++) {
    let angle = random(TWO_PI);
    let radius = 180 + random(-3, 3);
    let x = centerX + cos(angle) * radius;
    let y = centerY + sin(angle) * radius;
    movers.push(new Mover(x, y, color(255, 255, 255, 140)));
  }


  for (let i = 0; i < 250; i++) {
    let x = centerX - 45 + random(-40, 40);
    let y = centerY - 120 + random(-50, 50);
    movers.push(new Mover(x, y, color(255, 255, 255, 190)));
  }
  for (let i = 0; i < 250; i++) {
    let x = centerX + 45 + random(-40, 40);
    let y = centerY - 120 + random(-50, 50);
    movers.push(new Mover(x, y, color(255, 255, 255, 190)));
  }


  for (let i = 0; i < 200; i++) {
    let angle = random(TWO_PI);
    let radius = 18 + random(-3, 3);
    let x = centerX + cos(angle) * radius;
    let y = centerY - 50 + sin(angle) * radius;
    movers.push(new Mover(x, y, color(255, 80, 80, 200)));
  }


  for (let i = 0; i < 350; i++) {
    let angle = random(PI, TWO_PI);
    let radius = 160 + random(-3, 3);
    let x = centerX + cos(angle) * radius;
    let y = centerY + sin(angle) * radius + 20;
    movers.push(new Mover(x, y, color(40, 40, 40, 180)));
  }


  for (let i = 0; i < 200; i++) {
    let x = centerX + random(-50, 50);
    let y = centerY + 220 + random(-30, 30);
    movers.push(new Mover(x, y, color(255, 230, 80, 180)));
  }
}

function draw() {
 
  for (let m of movers) {
    m.update();
    m.show();
  }

  fill(0, 80);
  textAlign(CENTER);
  textSize(40);
  text("noise Project", width / 2, height - 40);
}
