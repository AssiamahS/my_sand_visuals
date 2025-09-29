let particles = [];
let colors = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  // Initialize particles
  for (let i = 0; i < 1500; i++) {
    particles.push(new Particle(random(width), random(height)));
  }

  // Gradient colors
  colors = [
    color(255, 180, 100, 200),
    color(100, 200, 255, 200),
    color(200, 255, 150, 200)
  ];
}

function draw() {
  background(0, 25); // fading trail

  for (let p of particles) {
    p.update();
    p.display();
  }
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.size = random(1, 3);
    this.color = random(colors);
  }

  update() {
    // Organic motion using Perlin noise
    let n = noise(this.pos.x * 0.002, this.pos.y * 0.002, frameCount * 0.002);
    let angle = TAU * n;
    this.vel = p5.Vector.fromAngle(angle).mult(random(0.5, 3));
    this.pos.add(this.vel);

    // Wrap around edges
    if (this.pos.x < 0) this.pos.x = width;
    if (this.pos.x > width) this.pos.x = 0;
    if (this.pos.y < 0) this.pos.y = height;
    if (this.pos.y > height) this.pos.y = 0;

    // Smooth gradient color change
    this.color = lerpColor(colors[0], colors[1], noise(frameCount * 0.01));
    this.size = map(noise(this.pos.x, this.pos.y), 0, 1, 1, 6);
  }

  display() {
    fill(this.color);
    circle(this.pos.x, this.pos.y, this.size);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
