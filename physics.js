function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
   rectMode(CENTER);
}

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
}

var size = Math.min(window.innerHeight,window.innerWidth);
var meter = size/10;
var centerX = window.innerWidth/2;
var centerY = window.innerHeight/2;
var time = 0;
var mouseBeingDragged = false;
var onFloor = false;
var gravity =  -9.80665;  // meters/seconds^2
var normalForce = -gravity;
var forcesChanged = false;

var object = {
    mass: 2, // kilograms
    diameter: 1, // meters
    x: {position: {initial: 0, current: 0}, // meters
        velocity: {initial: 0, current: 0}, // meters/second
        acceleration: 0, // meters/seconds^2
        netforce: 0, // newtons kg*m/s^2
    }, 
    y:{position: {initial: 0, current: 0}, // meters
       velocity: {initial: 0, current: 0}, // meters/second
       acceleration: gravity, // meters/seconds^2
       netforce: 2*gravity, // newtons kg*m/s^2
    }
};

function draw() {
    background(30, 112, 115);
    stroke(255, 255, 255);
    fill(255, 255, 255);

    size = Math.min(window.innerHeight,window.innerWidth);
    meter = size/10;
    strokeWeight(size/30);

    centerX = window.innerWidth/2;
    centerY = window.innerHeight/2;

    if (mouseBeingDragged === true){
        square(centerX + object.x.position.current * meter, centerY - object.y.position.current * meter, object.diameter);
    } else{

        if (centerY + object.y.position.current * meter + object.diameter/2 * meter > window.innerHeight){ //if hit floor
            if (onFloor === false) {
                onFloor = true;
                forcesChanged = true;
                object.y.netforce = normalForce;
                object.y.acceleration = object.y.netforce*frameRate()/object.mass;
                object.y.velocity.current = object.y.velocity.current + object.y.acceleration/frameRate();
            } else {

            }
        }

        if (centerY + object.y.position.current * meter < object.diameter/2 * meter){ //if hit cieling
            forcesChanged = true;
            object.y.netforce = -object.y.netforce;
        }

        if (centerX + object.x.position.current * meter < object.diameter/2 * meter || centerX + object.x.position.current * meter + object.diameter/2 * meter > window.innerWidth){ //if hit walls
            forcesChanged = true;
            object.x.netforce = -object.x.netforce;
        }

        if (forcesChanged === true){
            time = 0;

            object.x.velocity.initial = object.x.velocity.current;
            object.y.velocity.initial = object.y.velocity.current;
            
            object.x.position.initial = object.x.position.current;
            object.y.position.initial = object.y.position.current;

            object.x.acceleration = object.x.netforce*frameRate()/object.mass;
            object.y.acceleration = object.y.netforce*frameRate()/object.mass;

            forcesChanged = false;
        } else {
            time = time + 1/frameRate();
        }

        object.x.position.current = object.x.position.initial + object.x.velocity.initial * time + 0.5 * object.x.acceleration * time * time;
        object.y.position.current = object.y.position.initial + object.y.velocity.initial * time + 0.5 * object.y.acceleration * time * time;

        square(centerX + object.x.position.current * meter, centerY - object.y.position.current * meter, object.diameter);

    }
}

function mouseDragged(){
    object.x.position.current = (mouseX - centerX)/meter;
    object.y.position.current = -(mouseY - centerY)/meter;

    object.x.velocity.current = (mouseX-pmouseX)*frameRate()/meter;
    object.y.velocity.current = -(mouseY-pmouseY)*frameRate()/meter;

    mouseBeingDragged = true;
}

function mouseReleased(){
    mouseBeingDragged = false;
    forcesChanged = true;
}
