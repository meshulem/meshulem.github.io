//shift/e = fast drop, '/'/q = hold, arrows/wasd = turning, double cloick to pause or restart

//add checker for if can moe left or right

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
var initialColumn = 3;
var initialRow = 0;
var previousRow = initialRow;
var currentRow = initialRow;
var previousColumn = initialColumn;
var currentColumn = initialColumn;
var fallTimer = 0;
var moveTimer = 0;

var initialTimeToFall = 0.5;
var timeToFallBasedOnScore = initialTimeToFall;
var timeToFall;
var minimumTimeToFall = 0.1;

var timeToMove = 0.08;
var outlineRowsDown = 0;
var outlineRowCounter = 0;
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
var TimeOfFullLines = 0.15;
var currentScore = 0;
var highScore = 0;
var currentLevel = 0;
var string;
var colorVar;
var transparentColor;

const colors = ["black","cyan", "red","yellow","purple","green","blue","orange","grey", "white"];

const squares = [
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]],
   [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[8],colors[8],colors[8],colors[8],colors[8],colors[8]]
];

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
        [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]],
        [colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0]],
        [colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0],colors[0],colors[2],colors[2],colors[0]]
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
    if(!gamePaused && !gameOver && !fullLines){
        //Basic info
        background(30, 112, 115);
        centerX = window.innerWidth/2;
        centerY = window.innerHeight/2;
        size = Math.min(window.innerHeight,window.innerWidth);
        squareSize = size/25;
        fallTimer = fallTimer + 1/frameRate();
        moveTimer = moveTimer + 1/frameRate();

        //increases time to fall if moving sideways
        if(keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0))){
            timeToFall = 2.5*timeToFallBasedOnScore;
        } else {
            timeToFall = timeToFallBasedOnScore;
        }

        //decreases time if pressing down and not very close
        if(keyIsDown(DOWN_ARROW) || keyIsDown('S'.charCodeAt(0))){
            timeToFall = timeToFallBasedOnScore/10;
        }

        //kyote time
        if(outlineRowCounter === 0 && (keyIsDown(DOWN_ARROW) || keyIsDown(UP_ARROW) || keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('S'.charCodeAt(0)) || keyIsDown('W'.charCodeAt(0)) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0)))){
            timeToFall = 4.15*timeToFallBasedOnScore;
        }


        //place pieces: coming up, hold, and on the board
        if (isPieceInMotion){
            if (fallTimer >= timeToFall || (moveTimer >= timeToMove && (keyIsDown(RIGHT_ARROW) || keyIsDown(LEFT_ARROW) || keyIsDown('D'.charCodeAt(0)) || keyIsDown('A'.charCodeAt(0)))) || previousRotation != currentRotation){ //if piece in motion needs to fall, move, or rotate
                
                currentPiece("clear", previousRotation);

                if ((keyIsDown(RIGHT_ARROW) || keyIsDown('D'.charCodeAt(0))) && moveTimer >= timeToMove){
                    moveTimer = 0;
                    currentColumn = currentColumn + 1;
                }

                if ((keyIsDown(LEFT_ARROW) || keyIsDown('A'.charCodeAt(0))) && moveTimer >= timeToMove){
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

                if (fallTimer >= timeToFall && outlineRowsDown > 0){ //if time to move down and can fall
                    fallTimer = 0;
                    currentRow = currentRow + 1;
                } else if (fallTimer >= timeToFall){ //wants to fall but can't
                    fallTimer = 0;
                    isPieceInMotion = false;
                }
                
                currentPiece("reinstate", currentRotation)
            }
        } else { //if new piece is needed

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

            //empties Coming up pieces and hold
            for (var j = 0; j<20; j++) {//rows in pieces
                for (var i = 0; i<4; i++) {//columns in pieces
                    w=j;
                    q=i+11;

                    squares[w][q] = colors[8];
                }
            }

            //makes full lines gold for brief moment
            for (var j = 0; j<20; j++) {//rows in squares
                if (squares[j].slice(0, 10).every((x) => x != colors[0])){ //if the first 10 squares of this row are all full, 
                    for (var i = 0; i<10; i++) {//columns in pieces
                        squares[j][i] = colors[9];
                    }
                    fullLines = true;
                    
                }
            }

            for (var j = 0; j<4; j++) {//rows in pieces
                for (var i = 0; i<4; i++) {//columns in pieces

                    //coming up first
                    w = j+1;
                    q = i+11;

                    piece = comingUp[0];

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }

                    //coming up second
                    w = j+6;
                    q = i+11;

                    piece = comingUp[1];

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }

                    //coming up third
                    w = j+11;
                    q = i+11;

                    piece = comingUp[2];

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }

                    //hold
                    w = j+16;
                    q = i+11;

                    piece = hold;

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }

                    //piece on board
                    w = j+currentRow;
                    q = i+currentColumn;

                    piece = pieceInMotion;

                    if (pieces[piece][j][i] != colors[0]){//if piece is not empty
                        
                        if (squares[w][q] != colors[0]){
                           gameOver = true;
                        }
                        squares[w][q] = pieces[piece][j][i]; //fills in square
                    }
                }
            }

            isPieceInMotion = true;
        }
        
        //draws board and pieces
        strokeWeight(size/750);
        stroke(125);
        for (var i = 0; i<16; i++) {//columns
            if(i>9){stroke("black");}
            for (var j = 0; j<20; j++) {
                //color of square
                fill(squares[j][i]);

                //x and y values for key locations
                squareCornerX = centerX - 8 * squareSize + i * squareSize;
                squareCornerY = centerY - 10 * squareSize + j * squareSize;

                square(squareCornerX,squareCornerY,squareSize);
            }
        }

        //adding the outline of piece
        
        strokeWeight(size/700);
        piece = pieceInMotion;
        let colorVar = color(colors[piece]);
        stroke(colorVar);
        colorVar.setAlpha(120);
        fill(colorVar);

        //finding how far down the outline has to be 
        outlineRowsDown = 100; //set a high number so that counter will be less
        for (var i = 0; i<4; i++) {//columns in pieces
            squareFound = false;
            var j = 4; //starting out on the final row
            while (!squareFound && j != 0){ //looking for square as long as is needed
                j--; //going one row upward
                if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){
                    squareFound = true;
                }
            }

            if (squareFound){
                w = j+currentRow+1;
                q = i+currentColumn;

                outlineRowCounter = 0;

                while(w<20 && squares[w][q] === colors[0]){ //while counter can go downward
                    w++;
                    outlineRowCounter++;
                }

                if (outlineRowCounter < outlineRowsDown){ // only sets rowsdown to counter if this is shorter than previopus settings
                    outlineRowsDown = outlineRowCounter;
                }
            }
        }

        for (var j = 0; j<4; j++) {//rows in pieces
            for (var i = 0; i<4; i++) {//columns in pieces
                if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece is not empty
                
                    //x and y values for key locations
                    squareCornerX = centerX - 8 * squareSize + i * squareSize + currentColumn * squareSize;
                    squareCornerY = centerY - 10 * squareSize + j * squareSize + (currentRow + outlineRowsDown) * squareSize;

                    square(squareCornerX,squareCornerY,squareSize);
                }
            }
        }

    } else if (fullLines){
        fullLineTimer = fullLineTimer + 1/frameRate();

        if(fullLineTimer > TimeOfFullLines){
            fullLineTimer = 0;
            fullLines = false;

            //clear full lines (but takes out piece in motion so that it does not drop)
            fullLinesCount = 0;
            currentPiece("clear", currentRotation);
            for (var j = 0; j<20; j++) {//rows in squares
                if (squares[j].slice(0, 10).every((x) => x != colors[0])){ //if the first 10 squares of this row are all full,
                    fullLinesCount++;
                    for (var w = j; w>0; w--) {//rows in pieces
                        for (var q = 0; q<10; q++) {//columns in pieces
                            squares[w][q] = squares[w-1][q];
                        }
                    }
                }
            }
            currentPiece("reinstate", currentRotation);

            currentScore = currentScore + 400*fullLinesCount + 400*(fullLinesCount >= 3) + 1000*(fullLinesCount == 4); //1 line = 400, 2 lines = 800, 3 lines = 1600, 4 lines = 3000

            if (currentScore > highScore){ highScore = currentScore;}

            currentLevel = Math.floor(currentScore/10000);

            timeToFallBasedOnScore = Math.max(minimumTimeToFall, initialTimeToFall - (initialTimeToFall/3) * (currentLevel >= 1) - (initialTimeToFall/4) * (currentLevel >= 2) - (initialTimeToFall/6) * (Math.max(0, currentLevel - 2)))

        }
    }

    //draw scores (and line)
    fill(0, 255, 0);
    stroke(100, 160, 100);
    strokeWeight(size/300);
    line(centerX - (squares[0].length/2) * squareSize, centerY - (squares.length/2) * squareSize + 4 * squareSize, centerX  + (squares[0].length/2 - 6) * squareSize, centerY - (squares.length/2) * squareSize + 4 * squareSize );
    textFont('Courier New', squareSize*0.7);
    textCenterX = centerX -  (squares[0].length/2 + 2.65) * squareSize;
    textCenterY = centerY + (squares.length/4 + 2.5) * squareSize;
    string = currentLevel.toString().padStart(2, "0");
    text("Level:    " + string, textCenterX, textCenterY);
    textCenterX = centerX -  (squares[0].length/2 + 2.65) * squareSize;
    textCenterY = centerY + (squares.length/4 + 3.5) * squareSize;
    string = currentScore.toString().padStart(5, "0");
    text("Score: " + string, textCenterX, textCenterY);
    textCenterX = centerX -  (squares[0].length/2 + 2.65) * squareSize;
    textCenterY = centerY + (squares.length/4 + 4.5) * squareSize;
    string = highScore.toString().padStart(5, "0");
    text("High:  " + string, textCenterX, textCenterY);
}

function keyPressed(){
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

    if (key === "Shift" || key === "e"){ //hard drop
        currentPiece("clear", currentRotation);
        currentRow = currentRow + outlineRowsDown;
        outlineRowsDown = 0; //neccerary for how falling works
        fallTimer = 100;
    }
}

function currentPiece(action, rotation){
    if (action === "clear"){
        //empties current postition of piece in motion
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
        //places piece in new postion, or in old position if move was not possible
        for (var j = 0; j<4; j++) {//rows in pieces
            for (var i = 0; i<4; i++) {//columns in pieces
                
                w = j+currentRow;
                q = i+currentColumn;

                if (pieces[piece][j][i+rotation*degreeToColumnOffset] != colors[0]){//if piece is not empty
                    squares[w][q] = pieces[piece][j][i+currentRotation*degreeToColumnOffset]; //fills in square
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

                if(q<0 || q>9 || w>19 || squares[w][q] != colors[0]){
                    if(x === y){
                        return false;
                    } else {
                        moveIsPossible = false;
                    }
                }
            }
        }
    }




    if(x != y && !moveIsPossible){
        for (var s = 1; s<3; s++){
            for (var t = -1; t<2; t++){
                if (s != 0 && t != 0){
                    var y = s*t
                    moveIsPossible = true;
                    for (var j = 0; j<4; j++) {//rows in pieces
                        for (var i = 0; i<4; i++) {//columns in pieces
                            
                            w = j+currentRow;
                            q = i+currentColumn + y;

                            if (pieces[piece][j][i+currentRotation*degreeToColumnOffset] != colors[0]){//if piece to be placed is not empty

                                if(q<0 || q>9 || w>19 || squares[w][q] != colors[0]){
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

function doubleClicked(){
    if (gameOver) {
        gameOver = false;
        for (var j = 0; j<20; j++) { for (var i = 0; i<10; i++) {squares[j][i] = colors[0];}}
        comingUp = [Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7), Math.round(0.5+Math.random()*7)];
        hold = 0;
        pieceInMotion = Math.round(0.5+Math.random()*7);
        currentScore = 0;
        currentLevel = 0;
        timeToFallBasedOnScore = initialTimeToFall;

    } 
    else if (!gamePaused){gamePaused = true;} 
    else if (gamePaused) {gamePaused = false;}
}



