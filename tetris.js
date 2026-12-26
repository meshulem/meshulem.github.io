function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
}

//variables 
var initialSpeed = 1;
var speed = initialSpeed;
var softDropSpeed = speed*10;
var centerX = window.innerWidth/2;
var centerY = window.innerHeight/2;
var squareSize = size/100;
var size = Math.min(window.innerHeight,window.innerWidth);
var squareCornerX;
var squareCornerY;
var isPieceInMotion = false;
var w; //columns in squares
var q; //rows in squares
var piece;
var fallTimer = 0;
var moveTimer = 0;

var initialTimeToFall = 0.5;
var timeToFallBasedOnScore = initialTimeToFall;
var timeToFall;
var minimumTimeToFall = 0.04;

var timeToMove = 0.08;
var outlineRowsDown = 0;
var rowsDown = 0;
var rowsDownTotal = 0;
var squareFound = false;
var previousRotation = 0;
var currentRotation = 0;
var degreeToColumnOffset = 4/90; //for every 90 degrees of rotation of current or previous Rotation, the columns of pieces should be offset by 4 to the right
var moveIsPossible = true;
var justPutInHold = false;
var gameOver = false;
var gamePaused = false;
var fullLines = false;
var fullLineTimer = 0;
var initialTimeOfFullLines = 0.13;
var TimeOfFullLines = initialTimeOfFullLines;
var currentScore = 0;
var highScore = 0;
var currentLevel = 0;
var string;
var colorVar;
var transparentColor;

const colors = ["black","cyan", "red","yellow","purple","green","blue","orange","grey", "white"];

var squares = [
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]]
];

var midGameSizeChange;

var mainBoardHeight = 22;
var mainBoardWidth = 10;

changeDimensions("rows", mainBoardHeight - 1);
changeDimensions("columns", mainBoardWidth - (squares[0].length - 6));

var midGameSizeChange = false;

var initialColumn = Math.round(mainBoardWidth/2 - (4/2));
var initialRow = 0;

var previousRow = initialRow;
var currentRow = initialRow;
var previousColumn = initialColumn;
var currentColumn = initialColumn;

var pieces = [
    [   //empty
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]]
    ],
    [   //red line
        [colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[1],colors[0],colors[0],colors[1],colors[1],colors[1],colors[1],colors[0],colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[1],colors[0],colors[1],colors[1],colors[1],colors[1]],
        [colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[1],colors[0],colors[0],colors[0],colors[0],colors[0]]
    ],
    [   //orange box
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0]],
        [colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]]
    ],
    [   //blue hill
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[3],colors[0],colors[0],colors[0],colors[3],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[3],colors[0],colors[0]],
        [colors[3],colors[3],colors[3],colors[0],colors[3],colors[3],colors[0],colors[0],colors[3],colors[3],colors[3],colors[0],colors[0],colors[3],colors[3],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[3],colors[0],colors[0],colors[0],colors[3],colors[0],colors[0],colors[0],colors[3],colors[0],colors[0]]
    ],
    [   //green L
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[4],colors[0],colors[4],colors[4],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[4],colors[0],colors[0]],
        [colors[4],colors[4],colors[4],colors[0],colors[0],colors[4],colors[0],colors[0],colors[4],colors[4],colors[4],colors[0],colors[0],colors[4],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[4],colors[0],colors[0],colors[4],colors[0],colors[0],colors[0],colors[0],colors[4],colors[4],colors[0]]
    ],
    [   //yellow wrong L
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[5],colors[0],colors[0],colors[0],colors[0],colors[5],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[5],colors[5],colors[0]],
        [colors[5],colors[5],colors[5],colors[0],colors[0],colors[5],colors[0],colors[0],colors[5],colors[5],colors[5],colors[0],colors[0],colors[5],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[5],colors[5],colors[0],colors[0],colors[0],colors[0],colors[5],colors[0],colors[0],colors[5],colors[0],colors[0]]
    ],
    [   //purple right hand
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[6],colors[0],colors[6],colors[6],colors[0],colors[0],colors[0],colors[6],colors[0],colors[0]],
        [colors[6],colors[6],colors[0],colors[0],colors[0],colors[6],colors[6],colors[0],colors[0],colors[6],colors[6],colors[0],colors[6],colors[6],colors[0],colors[0]],
        [colors[0],colors[6],colors[6],colors[0],colors[0],colors[6],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[6],colors[0],colors[0],colors[0]]
    ],
    [   //cyan left hand
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[7],colors[0],colors[0],colors[0],colors[7],colors[7],colors[0],colors[7],colors[0],colors[0],colors[0]],
        [colors[0],colors[7],colors[7],colors[0],colors[0],colors[7],colors[7],colors[0],colors[7],colors[7],colors[0],colors[0],colors[7],colors[7],colors[0],colors[0]],
        [colors[7],colors[7],colors[0],colors[0],colors[0],colors[0],colors[7],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[7],colors[0],colors[0]]
    ]
];

var comingUp = [Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7)];

var hold = 0;

var pieceInMotion = Math.round(0.5+Math.random()*7);

function draw() {
    if(!gamePaused && !gameOver){
        //Basic info
        background(30, 112, 115);
        centerX = window.innerWidth/2;
        centerY = window.innerHeight/2;
        size = Math.min(window.innerHeight,window.innerWidth);
        squareSize = size*(1/(Math.max(mainBoardHeight, mainBoardWidth*0.85)+5));
        if (!fullLines){ fallTimer = fallTimer + 1/frameRate(); } else {fallTimer = fallTimer + 0.2/frameRate(); }
        moveTimer = moveTimer + 1/frameRate();

        timeToFall = timeToFallBasedOnScore;
        if(outlineRowsDown === 0 && (keyIsDown(DOWN_ARROW) || keyIsDown(UP_ARROW) || keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('S'.charCodeAt(0)) || keyIsDown('W'.charCodeAt(0)) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0)))){ //kyote time
            timeToFall = 4.15*timeToFall;
        } else if(keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0))){ //increases time to fall if moving sideways
            timeToFall = 2.5*timeToFall;
        } else if(keyIsDown(DOWN_ARROW) || keyIsDown('S'.charCodeAt(0))){ //decreases time if pressing down
            timeToFall = timeToFall/10;
        }

        //place pieces: coming up, hold, and on the board
        if (isPieceInMotion && !midGameSizeChange){
            if (fallTimer >= timeToFall || (moveTimer >= timeToMove && (keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0)))) || previousRotation != currentRotation){ //if piece in motion needs to fall, move, or rotate
                
                currentPiece("clear", previousRotation);

                if ((keyIsDown(RIGHT_ARROW) || keyIsDown('D'.charCodeAt(0))) && moveTimer >= timeToMove && !((keyIsDown(LEFT_ARROW) || keyIsDown('A'.charCodeAt(0))))){
                    moveTimer = 0;
                    currentColumn = currentColumn + 1;
                }

                if ((keyIsDown(LEFT_ARROW) || keyIsDown('A'.charCodeAt(0))) && moveTimer >= timeToMove && !((keyIsDown(RIGHT_ARROW) || keyIsDown('D'.charCodeAt(0))))){
                    moveTimer = 0;
                    currentColumn = currentColumn - 1;
                }

                moveIsPossible = checkIfMoveIsPossible(currentRotation, previousRotation); //checks if move is possible, does more checks if trying to rotate
                
                if (moveIsPossible){
                    previousColumn = currentColumn;
                    previousRotation = currentRotation;

                } else {
                    currentColumn = previousColumn;
                    currentRotation = previousRotation;
                } 

                if (fallTimer >= timeToFall && getOutlineRowsDown() > 0){ //if time to move down and can fall
                    fallTimer = 0;
                    currentRow = currentRow + 1;
                } else if (fallTimer >= timeToFall){ //wants to fall but can't
                    fallTimer = 0;
                    isPieceInMotion = false;
                }
                
                currentPiece("reinstate", currentRotation)
            }
        } else { //if new piece is needed

            if (midGameSizeChange){ 
                midGameSizeChange = false; 
                currentPiece("clear", currentRotation);
            } else {

                currentColumn = initialColumn;
                currentRow = initialRow;
                currentRotation = 0;
                previousRotation = 0;

                if(!justPutInHold){ 
                    pieceInMotion = comingUp[0];
                    comingUp[0] = comingUp[1];
                    comingUp[1] = comingUp[2];

                    comingUp[2] = Math.round(0.5+Math.random()*7);
                    while (comingUp[2] === pieceInMotion || comingUp[2] === comingUp[0] || comingUp[2] === comingUp[1]){ //new piece cannot be a piece already in place
                        comingUp[2] = Math.round(0.5+Math.random()*7);
                        if (comingUp[2] === 1){comingUp[2] = Math.round(0.5+Math.random()*7);} //makes line less common

                    }
                }

                justPutInHold = false;
            }

            //empties Coming up pieces and hold
            for (var j = 0; j<mainBoardHeight; j++) {//rows in sidebar
                for (var i = 0; i<4; i++) {//columns in sidebar
                    w = j;
                    q = i + mainBoardWidth + 1;

                    if((w > 0 && w <5) || (w > 5 && w <10) || (w > 10 && w <15) ||  (w > (mainBoardHeight - 6) && w <(mainBoardHeight - 1))){
                        squares[w][q] = colors[0];
                    } else{
                        squares[w][q] = colors[8];
                    }
                }
            }

            //makes full lines gold for brief moment
            fullLinesCount = 0;
            for (var j = 0; j<(squares.length); j++) {//rows in squares
                if (squares[j].slice(0, mainBoardWidth).every((x) => x != colors[0])){ //if row is full
                    fullLinesCount++; 
                    for (var i = 0; i<mainBoardWidth; i++) {//columns in pieces
                        squares[j][i] = colors[9];
                    }
                    fullLines = true;
                }
            }
            TimeOfFullLines = initialTimeOfFullLines + 0.01 * fullLinesCount + 0.04 * (fullLinesCount == 4);

            for (var j = 0; j<4; j++) {//rows in pieces
                for (var i = 0; i<4; i++) {//columns in pieces

                    //coming up
                    for (var e = 0; e<(comingUp.length); e++){
                        w = j                  + 1 + 5 * e;
                        q = i + mainBoardWidth + 1;

                        piece = comingUp[e];

                        if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                            try{ 
                                squares[w][q] = pieces[piece][j][i];
                            } catch { 
                                // this can cause an error when size is too small
                            }
                            
                        }
                    }

                    //hold
                    w = j + squares.length - 4 - 1;
                    q = i + mainBoardWidth     + 1;

                    piece = hold;

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }

                    //piece on board
                    w = j + currentRow;
                    q = i + currentColumn;

                    piece = pieceInMotion;

                    if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece is not empty

                        if (squares[w][q] != colors[0]){
                           gameOver = true;
                        }

                        squares[w][q] = pieces[piece][j][i+currentRotation*degreeToColumnOffset]; //fills in square
                    }
                }
            }

            isPieceInMotion = true;
        }

        //draws halo around board
        strokeWeight(size/35);
        if (gameOver){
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
        
        //draws board and pieces
        strokeWeight(size/750);
        stroke(125);
        for (var i = 0; i<(squares[0].length); i++) {//columns
            if(i>=mainBoardWidth){stroke("black");}
            for (var j = 0; j<(squares.length); j++) { //rows

                strokeWeight(size/750);
                stroke(100);

                if (!fullLines){ fill(getTrueColor(squares[j][i], "dark")); } else { fill(getTrueColor(squares[j][i], "light")); }

                squareCornerX = centerX - (squares[0].length/2) * squareSize + i * squareSize;
                squareCornerY = centerY - (squares.length/2)    * squareSize + j * squareSize;

                square(squareCornerX,squareCornerY,squareSize);

                if (!fullLines && squares[j][i] != "black"){

                    noStroke();

                    fill(getTrueColor(squares[j][i], "normal"));

                    squareCornerX = centerX - (squares[0].length/2) * squareSize + i * squareSize + 0.15 * squareSize;
                    squareCornerY = centerY - (squares.length/2)    * squareSize + j * squareSize + 0.15 * squareSize;

                    square(squareCornerX,squareCornerY,squareSize*0.7);

                    fill(getTrueColor(squares[j][i], "light"));

                    squareCornerX = centerX - (squares[0].length/2) * squareSize + i * squareSize + 0.25 * squareSize;
                    squareCornerY = centerY - (squares.length/2)    * squareSize + j * squareSize + 0.25 * squareSize;;

                    square(squareCornerX,squareCornerY,squareSize*0.15, squareSize*0.02);
                }
            }
        }

        //adding the outline of piece

        strokeWeight(size/700);
        piece = pieceInMotion;
        let colorVar = color(colors[piece]);
        stroke(colorVar);
        colorVar.setAlpha(120);
        fill(colorVar);

        outlineRowsDown = getOutlineRowsDown();

        for (var j = 0; j<4; j++) {//rows in pieces
            for (var i = 0; i<4; i++) {//columns in pieces
                if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece is not empty

                    fill(colorVar);
                
                    //x and y values for key locations
                    squareCornerX = centerX - (squares[0].length/2) * squareSize + i * squareSize + currentColumn                  * squareSize;
                    squareCornerY = centerY - (squares.length/2)    * squareSize + j * squareSize + (currentRow + outlineRowsDown) * squareSize;

                    if (squares[currentRow + outlineRowsDown + j][currentColumn + i] != colors[0]){
                        noFill();
                    }

                    square(squareCornerX,squareCornerY,squareSize);
                }
            }
        }
    }

    if (fullLines){
        fullLineTimer = fullLineTimer + 1/frameRate();

        if(fullLineTimer > TimeOfFullLines){
            fullLineTimer = 0;
            fullLines = false;

            //clear full lines (but takes out piece in motion so that it does not drop)
            currentPiece("clear", currentRotation);
            for (var j = 0; j<(squares.length); j++) {//rows in squares
                if (squares[j].slice(0, mainBoardWidth).every((x) => x != colors[0])){ //if row is full
                    for (var w = j; w>0; w--) {//rows in pieces
                        for (var q = 0; q<mainBoardWidth; q++) {//columns in pieces
                            squares[w][q] = squares[w-1][q];
                        }
                    }
                }
            }

            currentPiece("reinstate", currentRotation);

            addToScore(400*fullLinesCount + 400*(fullLinesCount >= 3) + 1000*(fullLinesCount == 4)); //1 line = 400, 2 lines = 800, 3 lines = 1600, 4 lines = 3000

        }
    }

    //draw scores (and line)
    fill(0, 255, 0);
    stroke(100, 160, 100);
    strokeWeight(squareSize/12);
    line(centerX - (squares[0].length/2) * squareSize, centerY - (squares.length/2) * squareSize + 4 * squareSize, centerX  + (squares[0].length/2 - 6) * squareSize, centerY - (squares.length/2) * squareSize + 4 * squareSize );
    //line(centerX + (squares[0].length/2 - 6) * squareSize, centerY + (squares.length/2 - 6) * squareSize,  centerX + (squares[0].length/2) * squareSize, centerY + (squares.length/2 - 6) * squareSize);
    textFont('Courier New', squareSize*0.7);
    textCenterX = centerX -  (squares[0].length/2 + 2.7) * squareSize;
    textCenterY = centerY + (squares.length/2 - 2.5) * squareSize;
    string = currentLevel.toString().padStart(2, "0");
    text("Level:    " + string, textCenterX, textCenterY);
    textCenterX = centerX -  (squares[0].length/2 + 2.7) * squareSize;
    textCenterY = centerY + (squares.length/2 - 1.5) * squareSize;
    string = currentScore.toString().padStart(5, "0");
    text("Score: " + string, textCenterX, textCenterY);
    textCenterX = centerX -  (squares[0].length/2 + 2.7) * squareSize;
    textCenterY = centerY + (squares.length/2 - 0.5) * squareSize;
    string = highScore.toString().padStart(5, "0");
    text("High:  " + string, textCenterX, textCenterY);

    //draw info button
    textFont('Courier New', (size/25)*0.7);
    textCenterX =             1.5 * (size/25);
    textCenterY = 2 * centerY - 1 * (size/25);
    fill(255, 255, 255, 100);
    stroke(255,255,255, 100); 
    strokeWeight(size/500);
    text("Info", textCenterX, textCenterY);
}

function keyPressed(){
    if (!gameOver && !gamePaused){

        if (key === "ArrowUp" || key === "w") {
            currentRotation = (currentRotation + 90) % 360; //adds 90 degrees but goes back to 0 if reaches 360
        }

        if (key === "/" || key === "q"){//hold

            currentPiece("clear", currentRotation);
            
            if(hold != 0){ //notes if pressed hold after first press
                justPutInHold = true;
                piece = hold;
                hold = pieceInMotion;
                pieceInMotion = piece;
            } else{
                hold = pieceInMotion;
            }

            isPieceInMotion = false;
        }

        if (key === "Shift" || key === "e"){ //fast drop
            currentPiece("clear", currentRotation);
            currentRow = currentRow + getOutlineRowsDown();
            fallTimer = 0;
            isPieceInMotion = false;
            currentPiece("reinstate", currentRotation);
            addToScore(100); //note that this means that someone can fast drop at the end of their game to atrificially inflate the score. Do with that whatever you want.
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
}

function currentPiece(action, rotation){
    if (action === "clear"){
        piece = pieceInMotion;
        for (var j = 0; j<4; j++) {//rows in pieces
            for (var i = 0; i<4; i++) {//columns in pieces

                w = j+currentRow;
                q = i+currentColumn;

                if (pieces[piece][j][i+rotation*degreeToColumnOffset] != colors[0]){//if piece is not empty
                    squares[w][q] = colors[0]; //empties in square
                }
            }
        }
    } else if (action === "reinstate"){
        for (var j = 0; j<4; j++) {//rows in pieces
            for (var i = 0; i<4; i++) {//columns in pieces
                
                w = j+currentRow;
                q = i+currentColumn;

                if (pieces[piece][j][i+rotation*degreeToColumnOffset] != colors[0]){//if piece is not empty
                    squares[w][q] = pieces[piece][j][i+rotation*degreeToColumnOffset]; //fills in square
                }
                
            }
        } 
    }
}
 
function checkIfMoveIsPossible(x,y){
    //sees if move is possible
    for (var j = 0; j<4; j++) {//rows in pieces
        for (var i = 0; i<4; i++) {//columns in pieces
            
            w = j+currentRow;
            q = i+currentColumn;

            if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece to be placed is not empty

                if(q<0 || q>(mainBoardWidth - 1) || w>(squares.length - 1) || squares[w][q] != colors[0]){
                    if(x === y){
                        return false;
                    } else {
                        moveIsPossible = false;
                    }
                }
            }
        }
    }

    //if trying to rotate
    if(x != y && !moveIsPossible){
        for (var s = 1; s<3; s++){
            for (var t = -1; t<2; t++){ //does this double for loop instead of doing y = -3; y <3, because then might not get the closest column that works
                if (s != 0 && t != 0){
                    var y = s*t
                    moveIsPossible = true;
                    for (var j = 0; j<4; j++) {//rows in pieces
                        for (var i = 0; i<4; i++) {//columns in pieces
                            
                            w = j+currentRow;
                            q = i+currentColumn + y;

                            if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece to be placed is not empty

                                if(q<0 || q>(mainBoardWidth - 1) || w>(squares.length - 1) || squares[w][q] != colors[0]){
                                    moveIsPossible = false;
                                    break;
                                }
                            }
                        }
                    }

                    if(moveIsPossible){
                        currentColumn = currentColumn + y;
                        return true;
                    }
                }
            }
        }

        return false;
    }

    return true;
}

function getOutlineRowsDown(){

    //finding how far down the outline has to be 
    rowsDownTotal = 100*squares.length; //set a high number so that rowsDown will be less
    for (var i = 0; i<4; i++) {//columns in pieces
        squareFound = false;
        var j = 3; //starting out on the final row
        while (!squareFound && j != 0){ //looking for square as long as is needed
            if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){
                squareFound = true;
            } else {
                j--; //going one row upward
            }
        }

        if (squareFound){
            w = j+currentRow+1;
            q = i+currentColumn;

            rowsDown = 0;

            while(w<(squares.length) && squares[w][q] === colors[0]){ //while counter can go downward
                w++;
                rowsDown++;
            }

            if (rowsDown < rowsDownTotal){ // only sets rowsdown to counter if this is shorter than previous columns
                rowsDownTotal = rowsDown;
            }
        }
    }

    return rowsDownTotal;
}

function doubleClicked(){
    if (gameOver) {
        gameOver = false;
        for (var j = 0; j<(squares.length); j++) { for (var i = 0; i<mainBoardWidth; i++) {squares[j][i] = colors[0];}}
        comingUp = [Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7)];
        hold = 0;
        currentScore = 0;
        currentLevel = 0;
        timeToFallBasedOnScore = initialTimeToFall;
        isPieceInMotion = false;

    } 
    else if (!gamePaused){gamePaused = true;} 
    else if (gamePaused) {gamePaused = false;}
}

function mouseClicked(){
    //info button
    if (mouseX < (3*(size/25)) & mouseY > (2*centerY - 2*(size/25))){ //if clicked info
        alert("Controls: Press w/d or right/left arrows to move sideways. Rotate using w or up arow. Fall down faster using s or down arrow. Use e or shift to fast drop. Use q or / to place in hold.\n\nDouble click to pause or restart.\n\n(Bonus: Press the letters of loki mid game to mess around with dimensions, but don't expect everything to go smoothly!)");
    }
}

function makeCopy(array){
    return JSON.parse(JSON.stringify(array));
}

function changeDimensions(dimension, change){

    //try-catches are placed here because this is called on strartup, when a lot of things here are not relevent nor accessable

    midGameSizeChange = true;

    try { currentPiece("clear", currentRotation)} catch {}

    if (dimension === "rows"){
        if (change > 0){
            
            for (var i = 0; i<change; i++){
                squares.unshift(makeCopy(squares[0]));
            } 
        } else if (change < 0){
            for (var i = 0; i<-change; i++){
                squares.shift();
            }
        }
        mainBoardHeight = squares.length;
    } else if (dimension === "columns"){
        if (change > 0){
            for (var i = 0; i<change; i++){
                for (var q = 0; q <(mainBoardHeight); q++){
                    squares[q].unshift(colors[0]);
                }
            } 
        } else if (change < 0){
            for (var i = 0; i<-change; i++){
                for (var q = 0; q <(mainBoardHeight); q++){
                    squares[q].shift();
                }
            }
        }
        mainBoardWidth = squares[0].length - 6;
    }

    initialColumn = Math.round(mainBoardWidth/2 - (4/2))

    if (change != 0){
        if (dimension === "rows"){
            try { currentRow = Math.max(0, currentRow + change)} catch {}
        } else if (dimension === "columns"){
            try { currentColumn = Math.max(0, currentColumn + change)} catch {}
        }
    }

    try { currentPiece("reinstate", currentRotation)} catch {}

}

function getTrueColor(colorName, mode){ //mode can be "dark", "normal", or "light"


    switch (colorName) {
            case "black":
                return [1, 10, 10];
            case "cyan":
                if (mode === "light"){
                    return [167, 232, 227];
                } else if (mode === "dark"){
                    return [15, 117, 109];
                } else {
                    return [23, 232, 215];
                }
            case "red":
                if (mode === "light"){
                    return [230, 168, 168];
                } else if (mode === "dark"){
                    return [117, 15, 15];
                } else {
                    return [224, 58, 58];
                }
            case "yellow":
                if (mode === "light"){
                    return [255, 251, 166];
                } else if (mode === "dark"){
                    return [153, 147, 29];
                } else {
                    return [224, 214, 25];
                }
            case "purple":
                if (mode === "light"){
                    return [224, 165, 250];
                } else if (mode === "dark"){
                    return [106, 33, 138];
                } else {
                    return [182, 59, 235];
                }
            case "green":
                if (mode === "light"){
                    return [157, 250, 168];
                } else if (mode === "dark"){
                    return [21, 125, 33];
                } else {
                    return [31, 222, 53];
                }
            case "blue":
                if (mode === "light"){
                    return [166, 195, 255];
                } else if (mode === "dark"){
                    return [27, 59, 125];
                } else {
                    return [45, 103, 227];
                }
            case "orange":
                if (mode === "light"){
                    return [252, 214, 151];
                } else if (mode === "dark"){
                    return [130, 89, 23];
                } else {
                    return [230, 157, 41];
                }
            case "grey":
                if (mode === "light"){
                    return [166, 159, 159];
                } else if (mode === "dark"){
                    return [146, 139, 139];
                } else {
                    return [166, 159, 159];
                }
            case "white":
                return [230, 247, 247];
        }
}

function addToScore(addition){

    currentScore = currentScore + addition;

    if (currentScore > highScore){ highScore = currentScore;}

    currentLevel = Math.floor(currentScore/10000);

    timeToFallBasedOnScore = Math.max(minimumTimeToFall, initialTimeToFall - (initialTimeToFall/4) * (currentLevel >= 1) - (initialTimeToFall/7) * (currentLevel >= 2) - (initialTimeToFall/10) * (Math.max(0, currentLevel - 2)))
}