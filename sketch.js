let particles = [];
let mic;
let started = false;
let globeRadius;
let colors = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  globeRadius = min(width, height) / 4;

  // Gradient colors
  colors = [
    color(255, 180, 100, 200),
    color(100, 200, 255, 200),
    color(200, 255, 150, 200)
  ];

  // Create globe particles
  let numParticles = 1000;
  for (let i = 0; i < numParticles; i++) {
    let theta = random(TWO_PI);
    let phi = random(PI);
    let x = globeRadius * sin(phi) * cos(theta);
    let y = globeRadius * sin(phi) * sin(theta);
    let z = globeRadius * cos(phi); // for depth sorting
    particles.push(new Particle(x, y, z));
  }

  // Mic button
  const button = document.getElementById("micButton");
  button.addEventListener("click", initMic);
}

function initMic() {
  if (!started) {
    userStartAudio().then(() => {
      mic = new p5.AudioIn();
      mic.start();
      started = true;
      document.getElementById("micButton").style.display = "none";
      console.log("Mic started!");
    });
  }
}

function draw() {
  background(0, 25); // trails effect
  translate(width / 2, height / 2); // center the globe

  let level = mic ? mic.getLevel() : 0;
  let explodeStrength = map(level, 0, 0.3, 0, globeRadius * 1.5);

  for (let p of particles) {
    p.update(explodeStrength);
    p.display();
  }
}

class Particle {
  constructor(x, y, z) {
    this.base = createVector(x, y, z); // position on globe
    this.pos = this.base.copy();
    this.vel = createVector(0,0,0);
    this.size = random(2, 6);
    this.color = random(colors);
  }

  update(explode) {
    // Move outwards if mic loud
    let direction = p5.Vector.sub(this.pos, createVector(0,0,0)).normalize();
    this.pos = p5.Vector.add(this.base, direction.mult(explode));

    // Add slight organic motion
    this.pos.x += random(-1,1);
    this.pos.y += random(-1,1);

    // Size pulse with mic
    this.size = map(explode, 0, globeRadius*1.5, 2, 12);
  }

  display() {
    fill(this.color);
    circle(this.pos.x, this.pos.y, this.size);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
