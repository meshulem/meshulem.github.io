function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
}

var movesAllowedInARow = 2; // more moves mean more delay is possible, but also more dexterity and complexity. 2 is a good balance.

var sound = false;
var musicExists = false;

var gameState = "start"; //can be "start", "now", "kyote", and "over"
var currentScore = 0;
var highScore = 0;

var directions = [];
var directionMoved = "right";
var moveTimer = 0;
var timeToMove = 0.13;
var kyoteTime = timeToMove * 0.6;
var timeToUse;

var size = Math.min(window.innerHeight,window.innerWidth);
var centerX = window.innerWidth/2;
var centerY = window.innerHeight/2;
var squareCornerX;
var squareCornerY;

var snakeHeadColumn;
var snakeHeadRow;
var snakeTailColumn;
var snakeTailRow;
var moveRow = 0;
var moveColumn = 1;
var moveAngle = 0;
var previousMoveRow = 0;
var previousMoveColumn = 1;
var previousMoveAngle = 0;
var appleRow = 8;
var appleColumn = 13;
var appleSpaceFound;

var string;

var lengthOfEmptySquarestoAdd;

var squares = [
    ["w","w","w","w","w","w","w","w","w","w","w","w","w","w","w","w","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","s","s","s","s","e","e","e","e","e","e","e","a","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","e","e","e","e","e","e","e","e","e","e","e","e","e","e","e","w"],
    ["w","w","w","w","w","w","w","w","w","w","w","w","w","w","w","w","w"],
];

var squareSize = size/(1.5*squares.length);

var snake = [
    [8, 2],
    [8, 3],
    [8, 4],
    [8, 5],
];

var rowWhereEverythingisPlaced = 8;

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  
   //Basic info
   background(30, 112, 115);
   centerX = window.innerWidth/2;
   centerY = window.innerHeight/2;
   size = Math.min(window.innerHeight,window.innerWidth);
   squareSize = size/(1.5*Math.max(squares.length, squares[0].length*0.9));

   kyoteTime = Math.min(0.05 + 0.001*currentScore, 0.08);

   //draws halo around board
   strokeWeight(size/35);
   if (gameState == "over"){
    stroke(255, 0, 0, 25);
    fill(255, 0, 0, 25);
   } else {
    stroke(255, 255, 255, 25);
    fill(255, 255, 255, 25);
   }
   for (var i = 0; i<5; i++){
       rect(centerX - (squares[0].length/2+1) * squareSize + i * 0.25 * squareSize,
              centerY - (squares.length/2+1)  * squareSize + i * 0.25 * squareSize,
              (squares[0].length+2) * squareSize - 2 * i * 0.25 * squareSize, 
              (squares.length+2) * squareSize - 2 * i * 0.25 * squareSize
        );
   }

   //draws board
   stroke(32, 126, 214);
   for (var j = 0; j<squares.length; j++) {//rows
     for (var i = 0; i<squares[0].length; i++) {//columns

        //x and y values for key locations
        squareCornerX = centerX - (squares[0].length/2) * squareSize + i * squareSize;
        squareCornerY = centerY + (squares.length/2) * squareSize - (j+1) * squareSize;

        fill(0, 1, 7); 
        strokeWeight(size/750);

        square(squareCornerX,squareCornerY,squareSize);

        if (squares[j][i] == "s"){ 
            fill(10, 255, 20); 
            strokeWeight(0);
        } else if (squares[j][i] == "a") { 
            fill(255, 5, 15); 
            strokeWeight(size/750);
        } else if (squares[j][i] == "w") { 
            if (gameState != "over"){
                fill(230, 230, 235); 
            } else {
                fill(240, 10, 30); 
            }
            strokeWeight(0);
        } else {
            fill(0, 1, 7); 
            strokeWeight(size/750);
        }

        square(squareCornerX,squareCornerY,squareSize);

     }
   }

   if (gameState == "now" || gameState == "kyote"){

        if (gameState == "now" ) { timeToUse = timeToMove; } else { timeToUse = kyoteTime; }

        moveTimer = moveTimer + 1/frameRate();
        if (moveTimer >= timeToUse){
            moveTimer = 0;

            if (directions.length != 0){
                directionMoved = directions.shift();
            }

            Move(directionMoved);
                
        } 
   }

   //draw scores
   fill(0, 255, 0);
   stroke(100, 160, 100);
   strokeWeight(size/300);
   textFont('Courier New', squareSize*0.75);
   textCenterX = centerX -  (squares[0].length/2 + 2.2) * squareSize;
   textCenterY = centerY + (squares.length/2 - 2) * squareSize;
   string = currentScore.toString().padStart(2);
   text("Score: " + string, textCenterX, textCenterY);
   textCenterX = centerX -  (squares[0].length/2 + 2.2) * squareSize;
   textCenterY = centerY + (squares.length/2 - 1) * squareSize;
   string = highScore.toString().padStart(2);
   text("High:  " + string, textCenterX, textCenterY);

   textFont('Courier New', (size/25)*0.75);

   //draw sound button
   textCenterX = 2 * centerX - 1.8 * (size/25);
   textCenterY = 2 * centerY - 1 * (size/25);
   if (sound) { 
        fill(255, 255, 255);
        stroke(255,255,255); 
        strokeWeight(size/300);
   } else { 
        fill(255, 255, 255, 100);
        stroke(255,255,255, 100); 
        strokeWeight(size/500);
   }
   text("Sound", textCenterX, textCenterY);

   //draw info button
   textCenterX =             1.5 * (size/25);
   textCenterY = 2 * centerY - 1 * (size/25);
   fill(255, 255, 255, 100);
   stroke(255,255,255, 100); 
   strokeWeight(size/500);
   text("Info", textCenterX, textCenterY);
}

function keyPressed(){

    if (["w", "a", "s", "d", "ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(key)){

        if (gameState == "start"){ gameState = "now"; }

        switch (true) {
            case (key == "w" || key == "ArrowUp"):
                directions.push("up");
                break;
            case (key == "a" || key == "ArrowLeft"):
                directions.push("left");
                break;
            case (key == "s" || key == "ArrowDown"):
                directions.push("down");
                break;
            case (key == "d" || key == "ArrowRight"):
                directions.push("right");
                break;
        }

        if (directions.length > movesAllowedInARow) { directions.shift(); }
    }

    //some bullshit
    if (key === "l"){
    changeDimensions("rows", -1);
    }
    if (key === "o"){
    changeDimensions("rows", 1);
    }
    if (key === "k"){
    changeDimensions("columns", -1);
    }
    if (key === "i"){
    changeDimensions("columns", 1);
    }
}

function Move(directionToMove){

    snakeHeadRow = snake[snake.length - 1][0];
    snakeHeadColumn = snake[snake.length - 1][1];

    switch (directionToMove) {
        case "up":
            moveRow = 1;
            moveColumn = 0;
            moveAngle = 90;
            break;
        case "left":
            moveRow = 0;
            moveColumn = -1;
            moveAngle = 180;
            break;
        case "down":
            moveRow = -1;
            moveColumn = 0;
            moveAngle = 270;
            break;
        case "right":
            moveRow = 0;
            moveColumn = 1;
            moveAngle = 0;
            break;
    }

    if (Math.abs(previousMoveAngle - moveAngle) == 180){
        moveRow = previousMoveRow;
        moveColumn = previousMoveColumn;
        moveAngle = previousMoveAngle;
    } else {
        previousMoveRow = moveRow;
        previousMoveColumn = moveColumn;
        previousMoveAngle = moveAngle;
    }

    spaceToGo = squares[snakeHeadRow+moveRow][snakeHeadColumn+moveColumn];

    if (spaceToGo == "w" || spaceToGo == "s"){
        if (gameState != "kyote") { 
            gameState = "kyote"; 

            if (sound) { try{ var snakeKyote = new Audio('snakeKyote.mp3');  snakeKyote.volume = 0.1; snakeKyote.play(); } catch{} }
        } else { 
            gameState = "over"; 

            if (sound) { try{ var snakeHit = new Audio('snakeHit.mp3');  snakeHit.volume = 0.4; snakeHit.play(); } catch{} }
        }
    } else if (gameState == "kyote"){
        gameState = "now"; 
    }
        
    if (spaceToGo == "a"){

        if (sound) { try{ var snakeBite = new Audio('snakeBite.mp3');  snakeBite.volume = 0.4; snakeBite.play(); } catch{} }

        squares[appleRow][appleColumn] = "s";
        snake.push([appleRow, appleColumn]);

        putApple();
        currentScore++;
        if (currentScore > highScore) {highScore = currentScore;}

    } else if (spaceToGo == "e"){

        squares[snakeHeadRow+moveRow][snakeHeadColumn+moveColumn] = "s";
        snake.push([snakeHeadRow+moveRow, snakeHeadColumn+moveColumn]);

        snakeTail = snake.shift(); //removes and returns first element
        snakeTailRow = snakeTail[0];
        snakeTailColumn = snakeTail[1];

        squares[snakeTailRow][snakeTailColumn] = "e";
    }
}

function putApple(){
    appleSpaceFound = false;
    while (!appleSpaceFound){
        appleRow = Math.floor(Math.random() * squares.length);
        appleColumn = Math.floor(Math.random() * squares[0].length);

        if (squares[appleRow][appleColumn] == "e"){
            squares[appleRow][appleColumn] = "a";
            appleSpaceFound = true;
        }
    }
}

function getInitialPosition(){

    for (var j = 0; j<squares.length; j++) {//rows
     for (var i = 0; i<squares[0].length; i++) {//columns

            if (j === 0 || (j+1) === squares.length || i === 0 || (i+1) === squares[0].length){
                squares[j][i] = "w";
            } else if (j === Math.floor(squares.length/2) && ((i >=2 && i<=5) || i === squares[0].length - 4)){
                if (i >=2 && i<=5){ squares[j][i] = "s"; }
                if (i === squares[0].length - 4){ squares[j][i] = "a"; }
            } else {
                squares[j][i] = "e";
            }

        }
    }

    return Math.floor(squares.length/2);
}

function mouseClicked(){

    if (mouseX > (2*centerX - 3*(size/25)) & mouseY > (2*centerY - 2*(size/25))){ //if clicked sound
        if (!sound){
            sound = true;
            if (!musicExists){
                snakeSound = new Audio('snake.mp3'); 
                snakeSound.addEventListener('ended', function() {
                    this.currentTime = 0;
                    this.play();
                }, false);
                snakeSound.volume = 0.3;
                musicExists = true;
            } 
            snakeSound.play();
            
        } else {
            sound = false;
            snakeSound.pause();
        }
    } else if (mouseX < (3*(size/25)) & mouseY > (2*centerY - 2*(size/25))){ //if clicked info
        alert("Press wasd or arrows to move.\n\nIf you hit the snake, click anywhere on the page to restart.\n\n(Bonus: Press the letters of loki to mess around with dimensions, but don't expect everything to go smoothly!)");
    } else {

        rowWhereEverythingisPlaced = getInitialPosition();
        gameState = "start";
        moveRow = 0;
        moveColumn = 1;
        moveAngle = 0;
        previousMoveRow = 0;
        previousMoveColumn = 1;
        previousMoveAngle = 0;
        appleRow = rowWhereEverythingisPlaced;
        appleColumn = squares[0].length - 4;
        snake = [
            [rowWhereEverythingisPlaced, 2],
            [rowWhereEverythingisPlaced, 3],
            [rowWhereEverythingisPlaced, 4],
            [rowWhereEverythingisPlaced, 5]
        ];
        currentScore = 0;
        directions = [];
    }

        
}

function changeDimensions(dimension, change){

    //empties snake + apple
    if (change != 0){
        squares[appleRow][appleColumn] = "e";
        for (var i = 0; i < snake.length; i++){
            squares[snake[i][0]][snake[i][1]] = "e";
        }
    }

    if (dimension === "rows"){
        if (change > 0){

            var array = squares.pop();
            
            for (var i = 0; i<change; i++){
                squares.push(getRow());
            } 
            squares.push(array);


        } else if (change < 0){

            var array = squares.pop();

            for (var i = 0; i<-change; i++){
                squares.pop();
            }
            squares.push(array);

        }
    } else if (dimension === "columns"){
        if (change > 0){

            for (var i = 0; i<change; i++){
                for (var q = 0; q <(squares.length); q++){
                    squares[q].shift();
                    if (q != 0 && (q+1) != squares.length){
                        squares[q].unshift("e");
                    } else {
                        squares[q].unshift("w");
                    }
                    
                    squares[q].unshift("w");
                }
            } 

        } else if (change < 0){

            for (var i = 0; i<-change; i++){
                for (var q = 0; q <(squares.length); q++){
                    squares[q].shift();
                    squares[q].shift();
                    squares[q].unshift("w");
                }
            }

        }
    }

    if (change != 0){
        if (dimension === "columns"){
            appleColumn = Math.min(Math.max(1, appleColumn + change), squares[0].length - 1);
            
            for (var i = 0; i < snake.length; i++){
                snake[i][1] = Math.max(0, snake[i][1] + change);
            }
        }

        squares[appleRow][appleColumn] = "a";

        for (var i = 0; i < snake.length; i++){
            squares[snake[i][0]][snake[i][1]] = "s";
        }
    }
}

function getRow(){

    lengthOfEmptySquarestoAdd = squares[0].length -2;

    string = ["w"];

    for (var q = 0; q < lengthOfEmptySquarestoAdd; q++){
        string.push("e");
    }
    string.push("w");

    return string;
}