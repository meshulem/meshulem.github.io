// add another arry where findavialable moves writes pieces to be captured if that square is gone to. if multiple options, choose the one with more captures. empty after every use.

function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
}

var gameOver = false;
var size = Math.min(window.innerHeight,window.innerWidth);
const selection = {
   first: {x:0, y:0, piece: "e"},
   second: {x:0, y:0, piece: "e"}
};
var centerX = window.innerWidth/2;
var centerY = window.innerHeight/2;
var squareSize = size/10;


var availableDirections = [];
var directionX = 0;
var directionY = 0;
var turn = "beige";
var flip = false;
var flipEveryTurn = false;

var squares = [
   ["e","p","e","p","e","p","e","p"],
   ["p","e","p","e","p","e","p","e"],
   ["e","p","e","p","e","p","e","p"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["P","e","P","e","P","e","P","e"],
   ["e","P","e","P","e","P","e","P"],
   ["P","e","P","e","P","e","P","e"]
];

var previousSquares = [];

var availableMoves = [
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"],
   ["e","e","e","e","e","e","e","e"]
];

var locationsOfPiecesCapturedGoingHere = [ //each cell structured like [row, column, row, column]
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]],
   [[],[],[],[],[],[],[],[]]
];


var colorVar;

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
   var piece;
   var squareCornerX;
   var squareCornerY;
   var squareCenterX;
   var squareCenterY;

    //draws halo around board based on turn or game over
   strokeWeight(size/35);
   if (gameOver === true){
       stroke(255, 0, 0, 25);
       fill(255, 0, 0, 25);
   } else if (turn === "beige") {
       stroke(255, 255, 255, 25);
       fill(255, 255, 255, 25);
   } else {
       stroke(255, 255, 0, 25);
       fill(255, 255, 0, 25);
   }
   for (var i = 0; i<5; i++){
       square(centerX - 4.2 * squareSize + i * 0.04 * squareSize,centerY - 4.2 * squareSize + i * 0.04 * squareSize, 8.4 * squareSize - 2 * i * 0.04 * squareSize);
   }

   //draws checkers board and pieces
   var j;
   for (var jRaw = 0; jRaw<8; jRaw++) {//rows
     for (var i = 0; i<8; i++) {//columns

        if (flip){
            j = 7 - jRaw;
        } else {
            j = jRaw;
        }

        strokeWeight(size/750);
        stroke(0, 0, 0);

       //color of square
       if ((i+jRaw)%2 == 0) {
           fill(194, 208, 209); //white square
       } else {
           fill(77, 98, 99); //black square          
       }

       //x and y values for key locations
       squareCornerX = centerX - 4 * squareSize + i * squareSize;
       squareCornerY = centerY - 4 * squareSize + j * squareSize;
       squareCenterX = squareCornerX + (squareSize/2);
       squareCenterY = squareCornerY + (squareSize/2);

       //draws squares and pieces
       square(squareCornerX,squareCornerY,squareSize);

       //setting up array mechanism (note that black is on top)
       piece = squares[jRaw][i];

       if (piece != "e"){
            colorVar = ColorOf(piece);
            fill(colorVar);
            circle(squareCenterX, squareCenterY, squareSize*0.7);
       }

       if (isKing(piece)){
            fill(0, 0, 0, 160);
            circle(squareCenterX, squareCenterY, squareSize*0.4);
       }

       noFill();
       if (availableMoves[jRaw][i] != "e"){ //checks if possible moves or hits need to be drawn
            if (availableMoves[jRaw][i] === "m"){ //if movable
                strokeWeight(squareSize/3);
                stroke(68, 227, 214, 135);
                circle(squareCenterX, squareCenterY, squareSize*0.1);
            } else { //if hitable
                strokeWeight(squareSize/3);
                stroke(230, 37, 104, 150);
                circle(squareCenterX, squareCenterY, squareSize*0.1);

                strokeWeight(squareSize/11.9);
                for (var q = 0; q<(locationsOfPiecesCapturedGoingHere[jRaw][i].length)/2 - 1; q++) {
                    circle(squareCenterX, squareCenterY, squareSize*(0.55 + 0.2*q));
                }
            }
        }
     }
   }


   stroke(255,255,255);
   textSize(size/50);
   //draws undo and flip button
   squareCornerX = centerX - 4 * squareSize;
   squareCornerY = centerY + 4 * squareSize;
   squareCenterX = squareCornerX - (squareSize/3);
   squareCenterY = squareCornerY + (squareSize/3);
   text("Undo", squareCenterX, squareCenterY);
   squareCornerX = centerX + 4 * squareSize;
   squareCenterX = squareCornerX + (squareSize/3);
   if (!flipEveryTurn) { stroke(255,255,255, 100); }
   text("Flip", squareCenterX, squareCenterY);
}


function mouseClicked() {

   //checks if click was not on chess board
   if (mouseX<(centerX-5*squareSize) || mouseX>(centerX+5*squareSize) || mouseY<(centerY-4*squareSize) || mouseY>(centerY+5*squareSize)){ //resets selection and available moves array if clicked outside vicinity of board

       for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties moves array
       selection.first.piece = "e";

   } else { //if click was near board

       //row and column from top right, starting with 0
       var rowSelected = Math.floor((mouseY - (centerY-4*squareSize))/squareSize); //subtracts space between board and top of screen, then divides by squareSize with no remainder to get row
       var columnSelected = Math.floor((mouseX - (centerX-4*squareSize))/squareSize); //subtracts space between board and right side of screen, then divides by squareSize with no remainder to get column
       if (rowSelected < 0 || columnSelected < 0 || columnSelected > 7 || rowSelected > 7){ //if click wasn't on board

            //undo button
            if(rowSelected === 8 && columnSelected === -1 && previousSquares.length != 0){
                squares = previousSquares.pop();
                
                //moves turn
                if (turn === "beige"){
                    turn = "orange";
                } else {
                    turn = "beige";
                }
                for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties moves array
                if (!gameOver && flipEveryTurn){
                    flip = !flip;
                }
               gameOver = false;
                selection.first.piece = "e";
            }

            //flip button
            if(rowSelected === 8 && columnSelected === 8){
                flipEveryTurn = !flipEveryTurn;
                if (turn === "beige"){ flip = false; } else { flip = true;}
            }

       } else if (gameOver === false){ //if game has not ended
           if (selection.first.piece === "e") { //if selected empty square, or if no square selected yet

                if (flip){ rowSelected = 7 - rowSelected;}

               //writes row and column
               selection.first.y = rowSelected;
               selection.first.x = columnSelected;
               selection.first.piece = squares[selection.first.y][selection.first.x]; //gets piece

               if (ColorOf(selection.first.piece) != turn || selection.first.piece === "e"){ //voids click if not clicker's turn or clicked empty square
                   selection.first.piece = "e";
               } else {
                   [moveFound, hitFound] = findAvailableMoves(selection.first.y, selection.first.x, selection.first.piece, true);

                   if (!moveFound && !hitFound){ selection.first.piece = "e"; }
               }
          
           } else { //if already selected piece

               if (flip){ rowSelected = 7 - rowSelected;}

               //writes row and column
               selection.second.y = rowSelected;
               selection.second.x = columnSelected;

               selection.second.piece = squares[selection.second.y][selection.second.x]; //gets piece, could be "e"/empty
              
               //checks if move is illegal
               if (availableMoves[selection.second.y][selection.second.x] != "e"){ //if space is movable or hittable

                    //saves position before moving 
                    squaresCopy = JSON.parse(JSON.stringify(squares)); //this way changing squares does not change previousSquares
                    previousSquares.push(squaresCopy);

                    //Moves piece
                    squares[selection.first.y][selection.first.x]= "e"; //makes first place selected empty
                    squares[selection.second.y][selection.second.x] = selection.first.piece; //moves piece to chosen place

                    //promotion
                    if (selection.second.y === 0 || selection.second.y === 7){
                        squares[selection.second.y][selection.second.x] = (selection.first.piece + selection.first.piece).slice(-2); //takes last two characters in case king goes back to this rank
                    }

                    if (Math.abs(selection.second.x - selection.first.x) > 1 || Math.abs(selection.second.y - selection.first.y) > 1){
                        removeCaptured(selection.second.y, selection.second.x); //uses array of captures from when code found available moves to remove captured pieces
                    }
                    
                    //moves turn
                    if (turn === "beige"){
                        turn = "orange";
                    } else {
                        turn = "beige";
                    }

                    [moveFoundTotal, hitFoundTotal] = checkIfAnyAvailableMoves();

                    if (!moveFoundTotal && !hitFoundTotal){
                        gameOver = true;
                    }

                    if (!gameOver && flipEveryTurn){
                        flip = !flip;
                    }
               }

               //resets selection and available moves array regardless of whether the move happened
               for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties available moves array
               selection.first.piece = "e";
           }
       }
   }
}


function checkIfAnyAvailableMoves(){

    if (turn === "beige"){
        piecesToLookFor = ["P", "PP"];
    } else {
        piecesToLookFor = ["p", "pp"];
    }

    moveFoundTotal = false;
    hitFoundTotal = false;

    for (var j = 0; j<8; j++) { //rows
        for (var i = 0; i<8; i++) { ///columns
            
            if (piecesToLookFor.includes(squares[j][i])){
                [moveFound, hitFound] = findAvailableMoves(j, i, squares[j][i], false);

                if (moveFound){ moveFoundTotal = true; }
                if (hitFound){ hitFoundTotal = true; }
            }
        }
    } 

    return [moveFoundTotal, hitFoundTotal];
}

//finds out available moves, including jumping pieces
function findAvailableMoves(y, x, pieceToMove, save){

    squaresCopy = makeCopy(squares);

    availableDirections = [ //rows and column
        [Direction(), Direction()],
        [Direction(), -Direction()]
    ];

    if (isKing(pieceToMove)){
        availableDirections.push(
            [-Direction(), Direction()], 
            [-Direction(), -Direction()],
        )
    }

    moveFound = false;
    hitFound = false;

    //moves
    for (var i = 0; i<availableDirections.length; i++) {
        directionY = availableDirections[i][0];
        directionX = availableDirections[i][1];
        if ((y + directionY) < 8 && (y + directionY) >= 0 && (x + directionX) < 8 && (x + directionX) >= 0){
            if (squaresCopy[y + directionY][x + directionX] === "e"){
                availableMoves[y + directionY][x + directionX] = "m";
                moveFound = true;
            }
        }
    }

    //hits (including double jumps)
    allHitsFound = false;
    possibleJumpingSpots = [[y, x]]
    for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {locationsOfPiecesCapturedGoingHere[j][i] = []; } }
    while (!allHitsFound) {

        if (possibleJumpingSpots.length === 0){
            allHitsFound = true;
        } else {
            [row, column] = possibleJumpingSpots.shift()

            for (var i = 0; i<availableDirections.length; i++) {
                directionY = availableDirections[i][0];
                directionX = availableDirections[i][1];
                if ((row + 2*directionY) < 8 && (row + 2*directionY) >= 0 && (column + 2*directionX) < 8 && (column + 2*directionX) >= 0){
                    if (squaresCopy[row + directionY][column + directionX] != "e"                                                   //if there is something to jump over
                        && ColorOf(squares[row + directionY][column + directionX]) != ColorOf(pieceToMove)                          //if that something is a different color than pieceToMove
                        && squaresCopy[row + 2*directionY][column + 2*directionX] === "e"                                           //if there is landing spot for jump
                        && !hasCoordinate(locationsOfPiecesCapturedGoingHere[row][column], row + directionY, column + directionX))  //if that landing spot has not already jumped over the square we're considering (useful for kings)
                        {

                        hitFound = true;
                        availableMoves[row + 2*directionY][column + 2*directionX] = "h";
                        //squaresCopy[row + directionY][column + directionX] = "e"; //so that when there is a king, future rounds cannot jump back over this piece

                        if (!possibleJumpingSpots.includes([row + 2*directionY , column + 2*directionX])){ 
                            possibleJumpingSpots.push([row + 2*directionY , column + 2*directionX]);
                        }
                        
                        if (locationsOfPiecesCapturedGoingHere[row + 2*directionY][column + 2*directionX].length <= locationsOfPiecesCapturedGoingHere[row][column].length){ //if jumping through this path is biggger than the current path to this cell (if there is one)
                            if (locationsOfPiecesCapturedGoingHere[row][column].length != 0){ //if there are hits from a previous jumping spot
                                array = makeCopy(locationsOfPiecesCapturedGoingHere[row][column]);
                                locationsOfPiecesCapturedGoingHere[row + 2*directionY][column + 2*directionX] = array.concat([row + directionY, column + directionX]);
                            } else {
                                locationsOfPiecesCapturedGoingHere[row + 2*directionY][column + 2*directionX] = [row + directionY, column + directionX];
                            }
                        }
                    }
                }
            }
        }
    }

    return [moveFound, hitFound];
}


function ColorOf(piece) {
    try{
        if (piece.toLowerCase() != piece){
            return "beige";
        } else {
            return "orange";
        }
    } catch (err){
        debugger;
    }

}

function isKing(piece) {
   if (piece.length == 2){
       return true;
   } else {
       return false;
   }
}

function Direction(){
   if (turn === "beige"){
       return -1;
   } else {
       return 1;
   }
}

function makeCopy(array){
    return JSON.parse(JSON.stringify(array));
}

function removeCaptured(y, x){

    //see findAvailableMoves for how locationsOfPiecesCapturedGoingHere is obtained.

    for (var i = 0; i<(locationsOfPiecesCapturedGoingHere[y][x].length)/2; i++) {
        row =    locationsOfPiecesCapturedGoingHere[y][x][2 * i];
        column = locationsOfPiecesCapturedGoingHere[y][x][2 * i + 1];
        squares[row][column] = "e";
    }
}

function hasCoordinate(array, value1, value2){

    //it's a bit shitty how this whole thing works but basically 
    //since locationsOfPiecesCapturedGoingHere is structured like [row, column, row, column, . . .]
    //you have iterate over each pair to see if a certain cell is there

    cellFound = false;
    for (var i = 0; i<(array.length)/2; i++) {
        if (array[2 * i] === value1 && array[2 * i +1] === value2){
            cellFound = true;
        }
    }

    return cellFound;
}



