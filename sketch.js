let x = 150;
let speed = 10;

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(255, 255,0);
  ellipse(x, height/2, 100);
  x = x + 10;
  if(x > width || x < 0) {
    //speed = speed * -1;
    speed*=-1;
  } else {
    x = x + speed;
  }
}
