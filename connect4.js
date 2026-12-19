function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
}

//variables
var gameOver = false;
var Xconnect;
var Yconnect;
var startPoint;
var endPoint;
var size = Math.min(window.innerHeight,window.innerWidth);
var centerX = window.innerWidth/2;
var centerY = window.innerHeight/2;
var squareSize = size/10;

const movesList = []; // Saves a list of moves in the form [rwo, column]

var turn = "red"; //can be "red" or "green"

const squares = [
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"]
];

const availableMoves = [
   ["m","m","m","m","m","m","m"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e"]
];
//Note that available moves stacks up "m"s. No "m"s get taken away except when undoing.

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  
   //Basic info
   background(30, 112, 115);
   centerX = window.innerWidth/2;
   centerY = window.innerHeight/2;
   size = Math.min(window.innerHeight,window.innerWidth);
   squareSize = size/10;
   var squareCornerX;
   var squareCornerY;
   var squareCenterX;
   var squareCenterY;

    //draws halo around board based on turn or game over
   strokeWeight(size/35);
   if (gameOver == true){
       stroke(255, 255, 255, 25);
       fill(255, 255, 255, 25);
   } else if (turn == "red") {
       stroke(168, 74, 50, 25);
       fill(168, 74, 50, 25);
   } else { // turn == "green"
       stroke(50, 168, 82, 25);
       fill(50, 168, 82, 25);
   }
   for (var i = 0; i<5; i++){
       rect(centerX - 3.7 * squareSize + i * 0.04 * squareSize,
              centerY - 3.2 * squareSize + i * 0.04 * squareSize,
              7.4 * squareSize - 2 * i * 0.04 * squareSize, 
              6.4 * squareSize - 2 * i * 0.04 * squareSize
        );
   }

   //draws board and pieces
   strokeWeight(size/750);
   stroke(0, 0, 0);
   for (var j = 0; j<6; j++) {//rows
     for (var i = 0; i<7; i++) {//columns

        //x and y values for key locations
        squareCornerX = centerX - 3.5 * squareSize + i * squareSize;
        squareCornerY = centerY + 2 * squareSize - j * squareSize;
        squareCenterX = squareCornerX + (squareSize/2);
        squareCenterY = squareCornerY + (squareSize/2);

        //draws square and empty circle
        fill(73, 82, 81);
        square(squareCornerX,squareCornerY,squareSize);
        fill(30, 112, 115);
        circle(squareCenterX,squareCenterY,squareSize*0.75);

        //draws piece (if there is one)
        if (squares[j][i] != "e"){

            if (squares[j][i] == "red") { fill(168, 74, 50); } else {fill(50, 168, 82);}

            circle(squareCenterX,squareCenterY,squareSize*0.7);
        }
     }
   }

   //draws undo button
   stroke(255,255,255);
   textSize(size/50);
   squareCornerX = centerX - 4.5 * squareSize;
   squareCornerY = centerY + 2 * squareSize;
   squareCenterX = squareCornerX + (squareSize/2);
   squareCenterY = squareCornerY + (squareSize/2);
   text("Undo", squareCenterX, squareCenterY);

   if (gameOver){

        startCornerX = centerX - 3.5 * squareSize + startPoint[1] * squareSize;
        startCornerY = centerY + 2 * squareSize - startPoint[0] * squareSize;
        startCenterX = startCornerX + (squareSize/2);
        startCenterY = startCornerY + (squareSize/2);

        endCornerX = centerX - 3.5 * squareSize + endPoint[1] * squareSize;
        endCornerY = centerY + 2 * squareSize - endPoint[0] * squareSize;
        endCenterX = endCornerX + (squareSize/2);
        endCenterY = endCornerY + (squareSize/2);

        strokeWeight(size/100);
        line(startCenterX, startCenterY, endCenterX, endCenterY)
   }

   //shows available move using space where mouse is hovering
   if (!gameOver && mouseX>(centerX-3.5*squareSize) && mouseX<(centerX+3.5*squareSize) && mouseY>(centerY-3*squareSize) && mouseY<(centerY+3*squareSize)){

        //checks which space ids available
        mouseXInRelationToLeftSideOfBoard = mouseX - (centerX-3.5*squareSize);

        column = Math.floor(mouseXInRelationToLeftSideOfBoard/squareSize);

        for (var j = 0; j<6; j++) {
            if (availableMoves[5 - j][column] == "full") {
                row = "null"; //will not place
                break;
            } else if (availableMoves[5 - j][column] == "m") { // searches from top going down because moves are added stacked
                row = 5 - j;
                break;
            }
        }

        if (row != "null"){
            availCornerX = centerX - 3.5 * squareSize + column * squareSize;
            availCornerY = centerY + 2 * squareSize - row * squareSize;
            availCenterX = availCornerX + (squareSize/2);
            availCenterY = availCornerY + (squareSize/2);

            circle(availCenterX,availCenterY,squareSize*0.45);
        }
   }
}

function mouseClicked() {

   //checks if click was on board and game is not over
   if (!gameOver && mouseX>(centerX-3.5*squareSize) && mouseX<(centerX+3.5*squareSize) && mouseY>(centerY-3*squareSize) && mouseY<(centerY+3*squareSize)){

        //checks which space click was on
        mouseXInRelationToLeftSideOfBoard = mouseX - (centerX-3.5*squareSize);

        column = Math.floor(mouseXInRelationToLeftSideOfBoard/squareSize);

        for (var j = 0; j<6; j++) {
            if (availableMoves[5 - j][column] == "full") {
                row = "null"; //will not place
                break;
            } else if (availableMoves[5 - j][column] == "m") { // searches from top going down because moves are added stacked
                row = 5 - j;
                break;
            }
        }

        if (row != "null"){
            squares[row][column] = turn;
            if (row != 5){
                availableMoves[row+1][column] = "m";
            } else {
                availableMoves[5][column] = "full";
            }
                
            movesList.push([row, column]);

            if (turn== "red") { turn = "green"; } else { turn = "red"; }

            checkIfFourAreConnected();
        }
   }

   //checks if click was on undo
   if (mouseX>(centerX-4.5*squareSize) && mouseX<(centerX-3.5*squareSize) && mouseY>(centerY+2*squareSize) && mouseY<(centerY+3*squareSize)){
        undo()
   }
}

function undo(){

    if (gameOver){ gameOver = false;}

    if (turn == "red"){turn = "green";} else {turn = "red";}

    [row, column] = movesList.pop();

    squares[row][column] = "e";

    try{
        availableMoves[row + 1][column] = "e"; //in case it is out of bounds
    } catch {
        availableMoves[row][column] = "m"; // because it says "full"
    }
}

function checkIfFourAreConnected(){

    // checks for any piece, than checks if a piece of the same color is above it, to the right of it, both to the right and above it, or both to the right and below it. 
    // If one of those is found, checks whether there is another piece in the continuing direction. Does it one more time and that should be 4.

    var connects = [
        [0, 1],
        [1, 0],
        [1,1],
        [1, -1]
    ];

    for (var j = 0; j<6; j++) {//rows
     for (var i = 0; i<7; i++) {//columns

        if (squares[j][i] != "e" && !gameOver){

            piece = squares[j][i];

            for (var q = 0; q<connects.length; q++){

                Xconnect = connects[q][0]
                Yconnect = connects[q][1]

                amountConnected = 1

                checkIsDone = false;
                while(!checkIsDone){

                    try { //might not work because out of bounds
                        if (squares[j+Yconnect*amountConnected][i + Xconnect*amountConnected] == piece){
                            amountConnected++;

                            if (amountConnected == 4){
                                gameOver = true;
                                checkIsDone = true;
                                startPoint = [j, i];
                                endPoint = [j+Yconnect*3, i + Xconnect*3];
                            }

                        } else {
                            checkIsDone = true;
                        }
                    } catch {
                        checkIsDone = true;
                    }
                }
            }
        }
     }
    }
}