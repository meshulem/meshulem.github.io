function myFunction() {
   
   ////Done////
   //turns
   //movement
   //movement without jumping
   //promotion
   //castling
   //letters and numbers
   //en passant
   //moves
   //half moves
   //notation disabmiguation
   //check
   //king can't move into check
   //start from different fen strings
   //undo
   //checkmate
   //repetition draw
   //50 half moves draw
   //stalemate draw
   //king cant castle through check
   
   ////To-Do////
   //promotion choice
   //autamic movement from notation (https://official-stockfish.github.io/docs/stockfish-wiki/Developers.html#using-stockfish-in-your-own-project)
   //array for computer to follow
   //random pick from multiple arrays
   //chessly london arrays
   //chessly explanations
   //engine (if possible)
   //black on bottom (flip entire screen and only change piece shape)
   //more arrays
   //go through and simplify everything
   
   function setup() {
      frameRate(60);
      createCanvas(window.innerWidth, window.innerHeight);
      textAlign(CENTER, CENTER);
   }
   
   //variables
   var checkmate = false;
   var gameDraw = false; //do not chenge to "draw"
   var gameOver = false;
   var empty = "eeeeeeee";
   var size = Math.min(window.innerHeight,window.innerWidth);
   const selection = {
      first: {x:0, y:0, piece: "e"},
      second: {x:0, y:0, piece: "e"}
   };
   var emptySquaresBetweenAttackerAndKing = 0;
   var kingToCheck = "";
   var king = {x:0, y:0};
   var checkFound = false;
   var checkFoundThisRound = false;
   var cannotMove = false;
   var check = "e";
   var centerX = window.innerWidth/2;
   var centerY = window.innerHeight/2;
   var squareSize = size/10;
   var pawnMovement;
   var startPosition = {
      first: {x:0, y:0},
      second: {x:0, y:0},
      next: {x:0, y:0}
   };
   var checkIsDone = false;
   var notation = "";
   var disambiguationColumn = "";
   var disambiguationRow = "";
   var rookOriginColumn;
   var rookDestinationColumn;
   var trueHalfMoves = 0;
   var foolsMate = ["f3", "e6", "g4", "Qh4#"];
   
   const fenStringsList = [];
   const movesList = [];
   
   //chess notation setup, notationColumns[0] + notationRows[0] will return a8, which is top right
   var notationColumns = ["a","b","c","d","e","f","g","h"];
   var notationRows = [8,7,6,5,4,3,2,1];
   
   //setup of board using fen
   var mainFenString;
   var turn;
   var castling;
   var enPassant;
   var halfMoves;
   var moves;
   var numbers;
   var number;
   var rowHolder;
   var spaceHolder;
   const squares = [
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"]
   ];
   const availableMoves = [
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"]
   ];
   const hypotheticalAvailableMoves = [
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"]
   ];
   const nonjumpingAvailableMoves = [
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"]
   ];
   const movesThatBlockCheck = [
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"],
      ["e","e","e","e","e","e","e","e"]
   ];
   
   BoardAndInfoFromFenString("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"); //start position
   if (CheckForACheck() === "yes"){ check = turn;} //checks for check if different starting fen string
   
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
      var pieceSize = size/20
      var piece;
      var color;
      var squareCornerX;
      var squareCornerY;
      var squareCenterX;
      var squareCenterY;
       //draws halo around board based on turn or game over
      strokeWeight(size/35);
      if (gameOver === true){
          stroke(255, 0, 0, 25);
          fill(255, 0, 0, 25);
      } else if (turn === "w") {
          stroke(255, 255, 255, 25);
          fill(255, 255, 255, 25);
      } else {
          stroke(0, 0, 0, 25);
          fill(0, 0, 0, 25);
      }
      for (var i = 0; i<5; i++){
          square(centerX - 4.2 * squareSize + i * 0.04 * squareSize,centerY - 4.2 * squareSize + i * 0.04 * squareSize, 8.4 * squareSize - 2 * i * 0.04 * squareSize);
      }
   
   
   
   
      //draws chessboard and pieces
      strokeWeight(size/750);
      stroke(0, 0, 0);
      for (var j = 0; j<8; j++) {//rows
        for (var i = 0; i<8; i++) {//columns
   
   
          //color of square
          if ((i+j)%2 == 0) {
              fill(194, 208, 209); //white square
          } else {
              fill(77, 98, 99); //black square          
          }
         
          //setting up array mechanism (note that black is on top)
          piece = squares[j][i];
          color = ColorOf(piece);
          piece = piece.toLowerCase();
   
   
          //x and y values for key locations
          squareCornerX = centerX - 4 * squareSize + i * squareSize;
          squareCornerY = centerY - 4 * squareSize + j * squareSize;
          squareCenterX = squareCornerX + (squareSize/2);
          squareCenterY = squareCornerY + (squareSize/2);
   
   
          //draws squares and pieces
          square(squareCornerX,squareCornerY,squareSize);
          drawPiecesAndMoves(squareCenterX, squareCenterY, piece, pieceSize, color, j, i);
        }
      }
     
      //draws big square, red if possible check, white on white's turn and vice versa (black stroke from earlier)
      if (cannotMove === true){
          stroke(255,0,0);
      } else if (turn === "w"){
          stroke(255,255,255);
      }
      square(centerX-4*squareSize,centerY-4*squareSize,8*squareSize); //draws big square around board
   
   
      stroke(255,255,255);
      textSize(size/40);
   
   
      //draws rank/file
      for (var j = 0; j<8; j++) {//rows
          squareCornerX = centerX - 4 * squareSize;
          squareCornerY = centerY - 4 * squareSize + j * squareSize;
          squareCenterX = squareCornerX - (squareSize/3);
          squareCenterY = squareCornerY + (squareSize/2);
          text(notationRows[j], squareCenterX, squareCenterY);
      }
      for (var i = 0; i<8; i++) {//columns
          squareCornerX = centerX - 4 * squareSize + i * squareSize;
          squareCornerY = centerY + 4 * squareSize;
          squareCenterX = squareCornerX + (squareSize/2);
          squareCenterY = squareCornerY + (squareSize/3);
          text(notationColumns[i], squareCenterX, squareCenterY);
      }
   
   
      textSize(size/50);
      //draws undo button
      squareCornerX = centerX - 4 * squareSize;
      squareCornerY = centerY + 4 * squareSize;
      squareCenterX = squareCornerX - (squareSize/3);
      squareCenterY = squareCornerY + (squareSize/3);
      text("Undo", squareCenterX, squareCenterY);
   }
   
   
   function drawPiecesAndMoves(x, y, p, s, c, j, i) { //squareCenterX, squareCenterY, piece, pieceSize, color, row, column
   
   
      //style
      strokeWeight(s/4);
      noFill();
      if (c === "w") {
          stroke(255, 255, 255);
      } else {
          stroke(0, 0, 0);
      }
   
   
      //shape of piece (order is important)
      if (p === "p") { //pawn
          line(x, y-(s/5), x, y+(s/5));
      } else if (p === "b") { //bishop
          line(x,y-(s/3),x-(s/3),y+(s/3));
          line(x,y-(s/3),x+(s/3),y+(s/3));
      } else if (p === "r") { //rook
          square(x-(s/3), y-(s/3), s/1.5, 5);
      } else if (p === "n") { //knight
          line(x-(s/3), y, x+(s/3), y);
          line(x-(s/3), y-(s/3), x-(s/3), y+(s/3));
          line(x+(s/3), y-(s/3), x+(s/3), y+(s/3));
      } else if (p === "q") { //queen
          line(x, y-(s/2), x, y+(s/2));
          ellipse(x, y-(s/2), s/3);
      } else if (p === "k") { //king
          if (check === c){ //if this king is in check
                  stroke(255, 0, 0); //king is red
              }
          line(x, y-(s/2), x, y+(s/2));
          line(x-(s/6), y-(s/6), x+(s/6), y-(s/6));
      }
   
   
      //moves
      if (availableMoves[j][i] != "e"){ //checks if possible moves or hits need to be drawn
          if (availableMoves[j][i] === "m"){ //if movable
              strokeWeight(s/3);
              stroke(68, 227, 214, 135);
              ellipse(x, y, s/3);
          } else { //if hitable
              strokeWeight(s/7);
              stroke(230, 37, 104, 135);
              ellipse(x, y, s/0.55);
          }
      }
   
   
      //resets info
      strokeWeight(size/750);
      stroke(0, 0, 0);
   }
   
   
   function mouseClicked() {
      if (gameOver === false){
          cannotMove = false;
      }
   
      //checks if click was not on chess board
      if (mouseX<(centerX-5*squareSize) || mouseX>(centerX+5*squareSize) || mouseY<(centerY-4*squareSize) || mouseY>(centerY+5*squareSize)){ //resets selection and available moves array if clicked outside vicinity of board
             
          for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties moves array
          selection.first.piece = "e";
   
   
      } else { //if click was near board
   
   
          //row and column from top right, starting with 0
          var rowSelected = Math.floor((mouseY - (centerY-4*squareSize))/squareSize); //subtracts space between board and top of screen, then divides by squareSize with no remainder to get row
          var columnSelected = Math.floor((mouseX - (centerX-4*squareSize))/squareSize); //subtracts space between board and right side of screen, then divides by squareSize with no remainder to get column
          if (rowSelected < 0 || columnSelected < 0 || columnSelected > 7 || rowSelected > 7){ //if click wasn't on board
   
              if(rowSelected === 8 && columnSelected === -1){ //undo button
                  BoardAndInfoFromFenString(fenStringsList.pop()); //removes last position
                  trueHalfMoves -= 1;
                  halfMoves -= 1;
                  if (CheckForACheck() === "yes"){
                      check = turn;
                  } else {
                      check = "e";
                  }
                  for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties moves array
                  checkmate = false;
                  gameOver = false;
                  cannotMove = false;
                  selection.first.piece = "e";
              }
   
          } else if (gameOver === false){ //if game has not ended
              if (selection.first.piece === "e") { //if selected empty square, or if no square selected yet
   
   
                  //writes row and column
                  selection.first.y = rowSelected;
                  selection.first.x = columnSelected;
                  selection.first.piece = squares[selection.first.y][selection.first.x]; //gets piece
   
   
                  if (ColorOf(selection.first.piece) != turn || selection.first.piece === "e"){ //voids click if not black's/white's turn or clicked empty square
                      selection.first.piece = "e";
                  } else {
                 
                      findAvailableMoves(selection.first.y, selection.first.x, selection.first.piece);
   
   
                      //availableMoves becomes hypotheticalAvailableMoves from findAvailableMoves
                      for (var j = 0; j<8; j++) {//rows
                          for (var i = 0; i<8; i++) {//columns
                              availableMoves[j][i] = hypotheticalAvailableMoves[j][i];
                          }
                      }
                  }
             
              } else { //if already selected piece
   
   
                  //writes row and column
                  selection.second.y = rowSelected;
                  selection.second.x = columnSelected;
   
   
                  selection.second.piece = squares[selection.second.y][selection.second.x]; //gets piece, could be "e"/empty
                 
                  //checks if move is illegal
                  if (availableMoves[selection.second.y][selection.second.x] != "e"){ //if space is movable or hittable
                     
                      //the order of the following actions is important. do not change without checking everything
                     
                      //fen strings
                      string = squares[0][0]; //fen string, starting with top right square
                      for (var j = 0; j<8; j++) {//rows
                          for (var i = 0; i<8; i++) {//columns
                              if (j != 0 || i != 0){ //if not top right square
                                  string = string + squares[j][i];
                                  if(i === 7 && j != 7){ //all right sides, except bottom
                                      string = string + "/";
                                  }
                              }
                          }
                      }
                      for (var i = 8; i>0; i = i-1) { //goes from 1 through 8 with which to replace that number of "e"s
                          checkIsDone = false;
                          while(checkIsDone === false){
                              if (string != string.replace(empty.slice(0, i), i)){ //sees if replacing will cange anything
                                  string = string.replace(empty.slice(0, i), i)
                              } else{    
                                  checkIsDone = true;
                              }
                          }
                      }
                      fenStringsList.push(string + " " + turn + " " + castling + " " + enPassant + " " + halfMoves + " " + moves)
   
   
                      //moves
                      trueHalfMoves += 1;
                      if (turn === "b"){
                          moves += 1;
                      }
                      if (squares[selection.second.y][selection.second.x] != "e" || selection.first.piece.toLowerCase() === "p"){ //if captured piece or moved pawn
                          halfMoves = 0;
                      } else {
                          halfMoves += 1;
                      }
   
   
                      //chess notation
                      if (selection.first.piece.toLowerCase() != "p"){ //if it's not a pawn, adds piece to notation and checks if move needs to be disambiguated
                          notation = selection.first.piece;
                         
                          //disambiguation
                          if(selection.first.piece.toLowerCase() != "k"){ //king and pawn do not need disambiguation
                              var i; //column (which will be found through indexOf function)
                              for (var j = 0; j<8; j++) {//rows
                                  i = squares[j].indexOf(selection.first.piece);
                                  if (i > -1 && (j != selection.first.y || i != selection.first.x)){//if there is another piece (of the same color) on the board (except for the piece itself)
                                      findAvailableMoves(j, i, squares[j][i]); //puts that piece's available moves in hypothetical available moves array
                                      if (hypotheticalAvailableMoves[selection.second.y][selection.second.x] != "e"){ //if another piece can also move/hit there, disambiguation is needed
                                          if(i != selection.first.x){ //if columns are different
                                              disambiguationColumn = notationColumns[selection.first.x]; //column needs to be written (row is only needed if columns are the same)
                                          } else {
                                              disambiguationRow = notationRows[selection.first.y]; //row needs to be written
                                          }
                                      }
                                  }
                              }
                              notation = notation + disambiguationColumn + disambiguationRow; //writes disambiguation if needed
   
   
                              //empties disambiguation needs
                              disambiguationColumn = "";
                              disambiguationRow = "";
                          }
   
   
                      } else if (selection.second.piece != "e") { // if pawn and capture, then adds column of pawn
                          notation = notationColumns[selection.first.x];
                      }
                      if (selection.second.piece != "e") { //adds "x" if capture (castling can't be capture, so no need to exclude)
                          notation =  notation + "x";
                      }
                      notation = notation + notationColumns[selection.second.x] + notationRows[selection.second.y];
                     
                      //castling and castling notation
                      if (selection.first.piece.toLowerCase() === "k" && Math.abs(selection.first.x - selection.second.x) > 1) { //checks if castling is happenning
                          if (selection.second.x === 6){ //if kingside
                              notation = "0-0";
                              rookOriginColumn = 7;
                              rookDestinationColumn = 5;
                          } else { //if queenside
                              notation = "0-0-0";
                              rookOriginColumn = 0;
                              rookDestinationColumn = 3;
                          }
   
   
                          //moves rook (king will move just like a normal move)
                          squares[selection.first.y][rookOriginColumn]= "e"; //makes rook's place empty
                          if (turn === "w"){
                              squares[selection.second.y][rookDestinationColumn] = "R"; //moves white rook
                          } else {
                              squares[selection.second.y][rookDestinationColumn] = "r"; //moves black rook
                          }
                      }
   
   
   
   
                      //changes array
                      squares[selection.first.y][selection.first.x]= "e"; //makes first place selected empty
                      squares[selection.second.y][selection.second.x] = selection.first.piece; //moves piece to chosen place
   
   
                      //pawn promotion
                      for (var i = 0; i<8; i++) {//columns
                          if (squares[0][i] === "P"){ //checks top row for white pawn
                              squares[0][i] = "Q"; //becomes white queen
                              notation = notation + "=Q";
                          }
                          if (squares[7][i] === "p"){ //checks bottom row for black pawn
                              squares[7][i] = "q"; //becomes black queen
                              notation = notation + "=q";
                          }
                      }
   
   
                      //en passant
                      enPassant = "-"
                      if (selection.first.piece.toLowerCase() === "p" && Math.abs(selection.first.y - selection.second.y) === 2){ //if pawn moved two squares
                          enPassant = notationColumns[selection.first.x] + notationRows[(selection.first.y + selection.second.y) / 2] //enpassant = the chess notation of square behind it
                      }
                      if (selection.first.piece.toLowerCase() === "p" && selection.first.x != selection.second.x && selection.second.piece === "e"){ //if pawn executed en passant
                          squares[selection.first.y][selection.second.x] = "e"; //empties semi-captured pawn
                      }
         
                      //castling Possiblity
                      if (selection.first.piece === "K" || squares[7][7] != "R" || squares[7][0] != "R"){ //if white king or rooks moved
                          if (selection.first.piece === "K" || squares[7][7] != "R"){
                              try {castling = castling.replace("K", ''); } catch (error) {} //tries to remove "K" from castling string
                          }
                          if (selection.first.piece === "K" || squares[7][0] != "R"){
                              try {castling = castling.replace("Q", ''); } catch (error) {} //tries to remove "Q" from castling string
                          }
                      } else if (selection.first.piece === "k" || squares[0][7] != "r" || squares[0][0] != "r"){ //if black king or rooks moved
                          if (selection.first.piece === "k" || squares[0][7] != "r"){
                              try {castling = castling.replace("k", ''); } catch (error) {} //tries to remove "k" from castling string
                          }
                          if (selection.first.piece === "k" || squares[0][0] != "r"){
                              try {castling = castling.replace("q", ''); } catch (error) {} //tries to remove "q" from castling string
                          }
                      }
                 
                      //moves turn
                      if (turn === "w"){
                          turn = "b";
                      } else {
                          turn = "w";
                      }
                     
                      //check and checkmate
                      check = "e"; //check is over, because otherwise would not have been able to play
                      if (CheckForACheck() === "yes"){
                          check = turn; //player is in check
                         
                          //check for checkmate
                          checkmate = true;
                          for (var j = 0; j<8; j++) {//rows
                              for (var i = 0; i<8; i++) {//columns
                                  if(ColorOf(squares[j][i]) === turn){
                                      findAvailableMoves(j,i,squares[j][i]); //find moves
                                      if (cannotMove === false){ //if even one piece can move
                                          checkmate = false; //there is no check mate
                                          break;
                                      }
                                  }
                              }
                          }
                          if(checkmate === true){
                              gameOver = true;
                              notation = notation + "#" + " ";
                              if (turn === "w"){
                                  notation = notation + "0-1"; //white has lost
                              } else {
                                  notation = notation + "1-0"; //black has lost
                              }
                          } else{ //if only check
                              notation = notation + "+";
                          }
                      }
                     
                      //draw
                      if(halfMoves >= 50){
                          gameDraw = true;
                      }
                      if (moves > 25){ //checks for stalemate if more than 25 moves
                          gameDraw = true;
                          for (var j = 0; j<8; j++) {//rows
                              for (var i = 0; i<8; i++) {//columns
                                  if(ColorOf(squares[j][i]) === turn){
                                      findAvailableMoves(j,i,squares[j][i]); //find moves
                                      if (cannotMove === false){ //if even one piece can move
                                          gameDraw = false; //there is no stalemate
                                          break;
                                      }
                                  }
                              }
                          }
                      }
                      if (gameDraw === true){
                          gameOver = true;
                          notation = notation + " 1/2-1/2";
                          cannotMove = true;
                      }
   
   
                      //final notation
                      console.log("Move " + trueHalfMoves + ": " + notation);
                      movesList.push(notation); //adds move to moves array
                      notation = "";
                  }
   
   
                  //resets selection and available moves array regardless of whether the move happened
                  for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {availableMoves[j][i] = "e"; } } //empties available moves array
                  selection.first.piece = "e";
              }
          }
      }
   }
   
   
   //finds out available moves, including jumping pieces
   function findAvailableMoves(y, x, pieceToMove){
   
      for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {hypotheticalAvailableMoves[j][i] = "e"; } } //empties hypotheticalAvailableMoves array
   
      if (pieceToMove.toLowerCase() === "k"){ //king
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if ((Math.abs(y - j) < 2 && Math.abs(x - i) < 2)){ //if move is possible with empty board
                      if(squares[j][i] === "e" || ColorOf(squares[j][i]) != turn){ //if move/hit is possible
   
   
                          squares[y][x] = "e"; //momentarily empties king
                          var q = squares[j][i]; //saves piece/empty square
                          squares[j][i] = pieceToMove; //momentarily places king
                          string = CheckForACheck();
                          squares[j][i] = q;  //reinstates piece/empty square
                          squares[y][x] = pieceToMove; //reinstates king
                          if  (string === "no"){ //if a check was not found
                              if (squares[j][i] === "e"){
                                  hypotheticalAvailableMoves[j][i] = "m"; //can move here
                              } else if (ColorOf(squares[j][i]) != turn) {
                                  hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                              }
                          }
                      }
                  }
              }
          }           
   
          //castling
          string = CheckForACheck();
          if (x === 4 && (y === 0 || y === 7) && string === "no"){ //checks if king is in initial position and not in check
               //adds available moves for castling if empty
               if (squares[y][1] === "e" && squares[y][2] === "e" && squares[y][3] === "e"){ //checks if queenside is empty
   
                   hypotheticalAvailableMoves[y][2] = "m"; //makes it possible to casle
   
                   //checks if king would be in check through castling this side
                   for(var i = 1; i<4; i++){
                       squares[y][x] = "e"; //momentarily empties king
                       squares[y][i] = pieceToMove; //momentarily places king
                       string = CheckForACheck();
                       squares[y][x] = pieceToMove; //reinstates king
                       squares[y][i] = "e"; //reinstates empty square
                       if  (string === "yes"){ //if hypothetical check was found
                           hypotheticalAvailableMoves[y][2] = "e"; //castling is not possible this side
                       }
                   }
               }
               if (squares[y][5] === "e" && squares[y][6] === "e"){ //checks if kingside is empty
   
                   hypotheticalAvailableMoves[y][6] = "m"; //makes it possible to casle
   
                   //checks if king would be in check through castling this side
                   for(var i = 5; i<7; i++){
                       squares[y][x] = "e"; //momentarily empties king
                       squares[y][i] = pieceToMove; //momentarily places king
                       string = CheckForACheck();
                       squares[y][x] = pieceToMove; //reinstates king
                       squares[y][i] = "e"; //reinstates empty square
                       if  (string === "yes"){ //if hypothetical check was found
                           hypotheticalAvailableMoves[y][6] = "e"; //castling is not possible this side
                       }
                   }
               }
   
               //even if possible, king could have moved
               //checks if king or rook has moved (because index of -1 means it doesn't exist)
               if (castling.indexOf("K") === -1) {hypotheticalAvailableMoves[7][6] = "e"; } //if white kingside not possible, then move reverts to "e"
               if (castling.indexOf("k") === -1) {hypotheticalAvailableMoves[0][6] = "e"; } //if black kingside not possible, then move reverts to "e"
               if (castling.indexOf("Q") === -1) {hypotheticalAvailableMoves[7][2] = "e"; } //if white queenside not possible, then move reverts to "e"
               if (castling.indexOf("q") === -1) {hypotheticalAvailableMoves[0][2] = "e"; } //if black queenside not possible, then move reverts to "e"
   
          }
         
      } else if (pieceToMove.toLowerCase() === "r"){ //rook
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if (i === x || j === y){ //if move is possible with empty board
                      if (squares[j][i] === "e"){
                          hypotheticalAvailableMoves[j][i] = "m"; //can move here
                      } else if (ColorOf(squares[j][i]) != turn) {
                          hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                      }
                  }
              }
          }
      } else if (pieceToMove.toLowerCase() === "b"){ //bishop
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if (Math.abs(y - j) === Math.abs(x - i)){ //if move is possible with empty board
                      if (squares[j][i] === "e"){
                          hypotheticalAvailableMoves[j][i] = "m"; //can move here
                      } else if (ColorOf(squares[j][i]) != turn) {
                          hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                      }
                  }
              }
          }
      } else if (pieceToMove.toLowerCase() === "n"){ //knight
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if ((Math.abs(y - j) === 2 && Math.abs(x - i) === 1) || (Math.abs(x - i) === 2 && Math.abs(y - j) === 1)){ //if move is possible with empty board
                      if (squares[j][i] === "e"){
                          hypotheticalAvailableMoves[j][i] = "m"; //can move here
                      } else if (ColorOf(squares[j][i]) != turn) {
                          hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                      }
                  }
              }
          }
      } else if (pieceToMove.toLowerCase() === "q"){ //queen
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if (y === j || x === i || Math.abs(y - j) === Math.abs(x - i)){ //if move is possible with empty board
                      if (squares[j][i] === "e"){
                          hypotheticalAvailableMoves[j][i] = "m"; //can move here
                      } else if (ColorOf(squares[j][i]) != turn) {
                          hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                      }
                  }
              }
          }
      } else if (pieceToMove.toLowerCase() === "p"){ //pawn
   
   
          //amount the pawn can move depending on initial position
          if (y === 1 || y === 6){ //color doesn't matter because can't go above board
              pawnMovement = 2;
          } else {
              pawnMovement = 1;
          }
   
   
          for (var j = 0; j<8; j++) {//rows
              for (var i = 0; i<8; i++) {//columns
                  if (x === i && (y - j === Direction()*pawnMovement || y - j === Direction())){ //if move is possible with empty board
                      if (squares[j][i] === "e"){
                          hypotheticalAvailableMoves[j][i] = "m"; //can move here
                      }
                  } else if (squares[j][i] != "e" && ColorOf(squares[j][i]) != turn && Math.abs(x - i) === 1 && y - j === Direction()){ //if hit is possible
                      hypotheticalAvailableMoves[j][i] = "h"; //can hit here
                  }
              }
          }
          //en passant
          if(enPassant != "-"){
              var i = enPassant[0]; //column (given in letters)
              var j = Number(enPassant[1]); //row (converted to a number)
              if (y - notationRows.indexOf(j) === Direction() && Math.abs(x - notationColumns.indexOf(i)) === 1){ //if pawn can execute an en passant
                  hypotheticalAvailableMoves[notationRows.indexOf(j)][notationColumns.indexOf(i)] = "h"; //makes en passant square hittable
              }
          }
      }
     
      //excludes jumps
      if (pieceToMove.toLowerCase() != "n" && pieceToMove.toLowerCase() != "k"){ //knight can jump and king can only go two spaces, so no need to exclude them form jumps
          CantJump(y,x);
          //empties possible moves or hits in hypothetical Available Moves array if "v"efified as non jumping
          for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) { if (nonjumpingAvailableMoves[j][i] != "v"){ hypotheticalAvailableMoves[j][i] = "e";}}}
      }
     
      //checks for a pin/check if not a king
      if (pieceToMove.toLowerCase() != "k"){
          squares[y][x] = "e"; //momentarily empties chosen piece
          string = CheckForACheck();
          squares[y][x] = pieceToMove; //reinstates piece
          if  (string === "yes"){ //if a pin/check was found
              //empties possible moves/hits in hypotheticalAvailableMoves array if doesn't block check
              for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) { if (movesThatBlockCheck[j][i] != "b"){ hypotheticalAvailableMoves[j][i] = "e";}}}
   
   
              if(movesThatBlockCheck[y][x] === "b") { //if piece is already blockling check (i.e. in a pin)
                  if (check === turn){ //if player is in check (from another attacker, obviously)
                      for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {hypotheticalAvailableMoves[j][i] = "e"; } } //empties hypotheticalAvailableMoves array
                  } else{ //if not in check
                      CantJump(y,x); //piece can't "jump" out of their line of pin
                      //empties possible moves or hits in hypothetical Available Moves array if "v"efified as non jumping
                      for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) { if (nonjumpingAvailableMoves[j][i] != "v"){ hypotheticalAvailableMoves[j][i] = "e";}}}
                  }
              }
          }
      }
   
   
      //checks if piece cannot move
      cannotMove = true;
      var i; //column (which will be found through indexOf function)
      for (var j = 0; j<8; j++) {//rows
          i = hypotheticalAvailableMoves[j].indexOf("m");
          if (i === -1){ //if no available move on this row
              i = hypotheticalAvailableMoves[j].indexOf("h");
              if (i === -1){ //if no available hit on this row
                  //nothing
              } else {
                  cannotMove = false;
              }
          } else {
              cannotMove = false;
          }
      }
   }
   
   
   //checks if king given is in check/would be in check
   function CheckForACheck(){
   
   
      for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {movesThatBlockCheck[j][i] = "e"; } } //empties moves that block check array
   
   
      checkFound = false;
   
   
      if (turn === "w"){
          kingToCheck = "K";
      } else{
          kingToCheck = "k";
      }
   
   
      //finding the king
      checkIsDone = false;
      var i = 0; //column (which will be found through indexOf function)
      for (var j = 0; j<8; j++) {//rows
          i = squares[j].indexOf(kingToCheck);
          if (i > -1){
              //takes the x and y coordinates of the top right of the 3*3 square surrounding the king
              king.y = j; //saves for later
              king.x = i; //saves for later
              startPosition.first.y = king.y - 1;
              startPosition.first.x = king.x - 1;
              checkIsDone = true;
          }
          if (checkIsDone === true) {break; };
      }
     
      //Check from pawn, knight or king
      // //only checks piece moved
      // //manual check
      for(var i = -1; i<2; i++){
          if(i != 0 && king.y - Direction() < 8 && king.y - Direction() + j >= 0 && king.x + i < 8 && king.x + i >= 0){ //if in board
              if(squares[king.y - Direction()][king.x + i].toLowerCase() === "p" && ColorOf(squares[king.y - Direction()][king.x + i]) != turn){ //if opponents pawn found
                  checkFound = true;
                  movesThatBlockCheck[king.y - Direction()][king.x + i] = "b";
              }
          }
      }
     
      //checking for knight checks
      for (var j = 0; j<5; j++) {//rows
          for (var i = 0; i<5; i++) {//columns
              if(Math.abs(king.x - (king.x - 2 + i)) === 1 && Math.abs(king.y - (king.y - 2 + j)) === 2 || Math.abs(king.y - (king.y - 2 + j)) === 1 && Math.abs(king.x - (king.x - 2 + i)) === 2){ //if a knight from this position attacks the king
                  if(king.y - 2 + j < 8 && king.y - 2 + j >= 0 && king.x - 2 + i < 8 && king.x - 2 + i >= 0){ //if in board
                      if((squares[king.y - 2 + j][king.x - 2 + i]).toLowerCase() === "n" && ColorOf(squares[king.y-2+j][king.x-2+i]) != turn){ //if opponents knight found
                          checkFound = true;
                          movesThatBlockCheck[king.y - Direction()][king.x + i] = "b";
                      }
                  }
              }
   
   
          }
      }
     
      //Check from queen, bishop or rook (could be discovered by any piece) 
      // //doesn't consider piece moved
      // //Goes through lines around the king that might house an attacker from the other player
      // //uses same system as checking for jumps
   
   
      for (var j = 0; j<3; j++) {//rows
          for (var i = 0; i<3; i++) {//columns
              if (startPosition.first.y + j < 8 && startPosition.first.y + j >= 0 && startPosition.first.x + i < 8 && startPosition.first.x + i >= 0){ //if square exists within board
                  if(squares[startPosition.first.y + j][startPosition.first.x + i] === "e" || ColorOf(squares[startPosition.first.y + j][startPosition.first.x + i]) != turn){ //if square in 3*3 square is empty or attacker
                      if (squares[startPosition.first.y + j][startPosition.first.x + i] != "e"){ //if space not empty, which means attacker
                          if(squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() != "n" && squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() != "p"){ //if there is attacker that can hit on close range and wasn't caclulated before (so no knight or pawn)
                              if (squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() === "q" ||
                              squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() === "k" ||
                              (squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() === "r" && (i === 1 || j === 1)) ||
                              (squares[startPosition.first.y + j][startPosition.first.x + i].toLowerCase() === "b" && (i != 1 && j != 1))){ //if attacker is capable of that line of attack
                                  checkFound = true;
                                  movesThatBlockCheck[startPosition.first.y + j][startPosition.first.x + i] = "b";
                              }
                          }
                      } else {//if square in 3*3 square is empty (which means that it is a possible line of attack)
                     
                          //takes the x and y coordinates of the top right of the 3*3 square surrounding the empty square using j and i
                          startPosition.second.y = startPosition.first.y + j; //saves for later
                          startPosition.second.x = startPosition.first.x + i; //saves for later
                          startPosition.next.y = startPosition.second.y - 1;
                          startPosition.next.x = startPosition.second.x - 1;
                         
                          //Since we know how the empry square relates to the top right of the 3*3 square surrounding the king by using j and i, we can use the
                          //same j and i for the second 3*3 square (surrounding the empty position) to see if a empty position/attacker from the other color is in the same relative space. If it's
                          //an empty square, then we do the same to that empty square's 3*3 square and so on. If, at some point, we find an attacker from the other color, then the king is in check.
                          checkFoundThisRound = false;
                          checkIsDone = false;
                          number = 0;
                          emptySquaresBetweenAttackerAndKing = 1;
                          while (checkIsDone === false || number > 10){
                              number += 1;
                              checkIsDone = true;
                              if (startPosition.next.y + j < 8 && startPosition.next.y + j >= 0 && startPosition.next.x + i < 8 && startPosition.next.x + i >= 0){ //if square exists within board
                                  string = squares[startPosition.next.y + j][startPosition.next.x + i];
                                  if (string === "e" || (turn != ColorOf(string) && string.toLowerCase() != "k" && string.toLowerCase != "p" && string.toLowerCase != "n")){ //if empty or attacker from other color that is a rook/bishop/queen because others were be checked earlier (except king, of course)
                                     
                                      checkIsDone = false;
                                      if (string != "e"){ //if it's an attacker
                                          checkIsDone = true; //there is no need to check further
                                          if (string.toLowerCase() === "q" || (string.toLowerCase() === "r" && (i === 1 || j === 1)) || (string.toLowerCase() === "b" && (i != 1 && j != 1))){ //if attacker is capable of that line of attack
                                              checkFoundThisRound = true; //It is check (or at least a possible check)
                                              checkFound = true;
                                          }
                                         
                                      } else { // if it's an empty square, then we need to check the 3*3 square surrounding it for more moves/hits
                                          checkIsDone = false;
                                          emptySquaresBetweenAttackerAndKing += 1
   
   
                                          //takes the x and y coordinates of the top right of the 3*3 square surrounding the previous empty square using j and i
                                          startPosition.next.y = startPosition.next.y + j - 1;
                                          startPosition.next.x = startPosition.next.x + i - 1 ;
                                       }    
                                   }
                               }
                           }
   
                           if (checkFoundThisRound === true){
                               emptySquaresBetweenAttackerAndKing += 2; //adding one so the for loop keeps going, and one to be able to hit the attacker
                               for (var q = 1; q<emptySquaresBetweenAttackerAndKing; q++){
                                   movesThatBlockCheck[king.y + q * Math.sign(startPosition.second.y - king.y)][king.x + q * Math.sign(startPosition.second.x - king.x)] = "b";
                               }
                           }
                       }
                   }
               }   
           }
       }
   
   
      if(checkFound === true){
          return "yes";
      } else {
          return "no";
      }
   }
   
   
   function ColorOf(piece) {
      if (piece.toLowerCase() != piece){
          return "w";
      } else {
          return "b";
      }
   }
   
   
   function Direction(){
      if (turn === "w"){
          return 1;
      } else {
          return -1;
      }
   }
   
   
   function BoardAndInfoFromFenString(fenString){
   
   
      //setup of board using fen
      const info = fenString.split(" "); //spliting by spaces
      mainFenString = info[0];
      turn = info[1];
      castling = info[2];
      enPassant = info[3];
      halfMoves = Number(info[4]);
      moves = Number(info[5]); //starts at one, goes up after black goes
   
   
      //replacing numbers with 'e's / empty spaces
      numbers = mainFenString.match(/\d+/g); //checking for numbers in main fen string
      for (var i = 0; i< numbers.length; i++) {
          number = numbers[i];
          mainFenString = mainFenString.replace(number, empty.slice(0,number)); //replaces number with that amount of 'e's from empty string with "eee"s
      }
   
   
      //split into rows
      const rows = mainFenString.split('/'); 
   
   
      //fills in array with pieces
      for(var j = 0; j<8; j++) {
          rowHolder = rows[j]; //takes a row
          spaceHolder = rowHolder.split(''); //takes every space of that row
          for(var i = 0; i<8; i++) {
              squares[j][i] = spaceHolder[i]; //takes a space into squares array
          }
      }
   
   
   }
   
   
   function CantJump(y,x){
   
   
      for (var j = 0; j<8; j++) { for (var i = 0; i<8; i++) {nonjumpingAvailableMoves[j][i] = "e"; }} //empties nonjumpingAvailableMoves array
     
      //takes the x and y coordinates of the top right of the 3*3 square surrounding the chosen piece
      startPosition.first.y = y - 1;
      startPosition.first.x = x - 1;
   
   
      //verifies moves or hits that are possible
      //uses same system as checking for checks from queens, bishops, or rooks
      for (var j = 0; j<3; j++) {//rows
          for (var i = 0; i<3; i++) {//columns
              if (startPosition.first.y + j < 8 && startPosition.first.y + j >= 0 && startPosition.first.x + i < 8 && startPosition.first.x + i >= 0){ //if square exists within board
                  nonjumpingAvailableMoves[startPosition.first.y + j][startPosition.first.x + i] = "v"; //automatically verifies surrounding squares because jumping is not relevant
                  if (hypotheticalAvailableMoves[startPosition.first.y + j][startPosition.first.x + i] === "m"){ //if hypotheticalAvailableMoves array says that it's a move (not hits, because a hit means that there is no need to go further)
   
   
                      //takes the x and y coordinates of the top right of the 3*3 square surrounding the possible move using j and i
                      startPosition.next.y = startPosition.first.y + j - 1;
                      startPosition.next.x = startPosition.first.x + i - 1;
                     
                      //Since we know how the first possible move relates to the top right of the 3*3 square surrounding the chosen piece by using j and i, we can use the
                      //same j and i for the second 3*3 square (surrounding the possible move) to see if a move/hit is in the same relative space. If it is, then it is
                      //verifed and if it's a move (as opposed to a hit),then we do the same to that possible move's 3*3 square and so on.
                      checkIsDone = false;
                      while (checkIsDone === false){
                          checkIsDone = true;
                          if (startPosition.next.y + j < 8 && startPosition.next.y + j >= 0 && startPosition.next.x + i < 8 && startPosition.next.x + i >= 0){ //if square exists within board
                              if (hypotheticalAvailableMoves[startPosition.next.y + j][startPosition.next.x + i] != "e"){ //if hypotheticalAvailableMoves array says that it's a move or hit
   
   
                                  nonjumpingAvailableMoves[startPosition.next.y + j][startPosition.next.x + i] = "v"; //verifies the move/hit           
                                     
                                  checkIsDone = false;
                                  if (hypotheticalAvailableMoves[startPosition.next.y + j][startPosition.next.x + i] === "h"){ //if it's a hit, then there is no need to check further
                                      checkIsDone = true;
                                  } else { // if it's a move, then we need to check the 3*3 square surrounding it for more moves/hits
                                      checkIsDone = false;
   
   
                                      //takes the x and y coordinates of the top right of the 3*3 square surrounding the previous possible move using j and i
                                      startPosition.next.y = startPosition.next.y + j - 1;
                                      startPosition.next.x = startPosition.next.x + i - 1 ;
                                  }    
                              }
                          }
                      }
                  }
              }   
          }
      }
   }
}





