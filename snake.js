function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
}

var movesAllowedInARow = 2; // more moves mean more delay is possible, but also more dexterity and complexity. 2 is a good balance.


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

var squares = getInitialPosition();

var squareSize = size/(1.5*squares.length);

var snake = [
    [8, 2],
    [8, 3],
    [8, 4],
    [8, 5],
];

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  
   //Basic info
   background(30, 112, 115);
   centerX = window.innerWidth/2;
   centerY = window.innerHeight/2;
   size = Math.min(window.innerHeight,window.innerWidth);
   squareSize = size/(1.5*squares.length);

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
       rect(centerX - (squares.length/2+1) * squareSize + i * 0.25 * squareSize,
              centerY - (squares.length/2+1)  * squareSize + i * 0.25 * squareSize,
              (squares.length+2) * squareSize - 2 * i * 0.25 * squareSize, 
              (squares.length+2) * squareSize - 2 * i * 0.25 * squareSize
        );
   }

   //draws board
   stroke(32, 126, 214);
   for (var j = 0; j<squares.length; j++) {//rows
     for (var i = 0; i<squares.length; i++) {//columns

        //x and y values for key locations
        squareCornerX = centerX - (squares.length/2) * squareSize + i * squareSize;
        squareCornerY = centerY + (squares.length/2) * squareSize - (j+1) * squareSize;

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

   //draw scores
   fill(0, 255, 0);
   stroke(100, 160, 100);
   strokeWeight(size/300);
   textFont('Courier New', squareSize*0.75);
   textCenterX = centerX -  (squares.length/2 + 2.2) * squareSize;
   textCenterY = centerY + (squares.length/4 + 2.8) * squareSize;
   string = currentScore.toString().padStart(2);
   text("Score: " + string, textCenterX, textCenterY);
   textCenterX = centerX -  (squares.length/2 + 2.2) * squareSize;
   textCenterY = centerY + (squares.length/4 + 3.8) * squareSize;
   string = highScore.toString().padStart(2);
   text("High:  " + string, textCenterX, textCenterY);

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


    if (previousMoveAngle != moveAngle){
        try{
            if (Math.random()*2>1)
            var snakeMove = new Audio('snakeMove.mp3'); 
            snakeMove.volume = 0.1; 
            snakeMove.play();
        } catch{
            //
        }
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
        } else { 
            gameState = "over"; 
        }
    } else if (gameState == "kyote"){
        gameState = "now"; 
    }
        
    if (spaceToGo == "a"){

        try{
            var snakeBite = new Audio('snakeBite.mp3'); 
            snakeBite.play();
        } catch{
            //
        }
        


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
        appleColumn = Math.floor(Math.random() * squares.length);

        if (squares[appleRow][appleColumn] == "e"){
            squares[appleRow][appleColumn] = "a";
            appleSpaceFound = true;
        }
    }
}

function getInitialPosition(){
    return [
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
}

function mouseClicked(){
    squares = getInitialPosition();
    gameState = "start";
    moveRow = 0;
    moveColumn = 1;
    moveAngle = 0;
    previousMoveRow = 0;
    previousMoveColumn = 1;
    previousMoveAngle = 0;
    appleRow = 8;
    appleColumn = 13;
    snake = [[8, 2],[8, 3],[8, 4],[8, 5]];
    currentScore = 0;
    directions = [];
}