//fix delete section, see ArrowRight/Left for details
//refine power to move everthing, to be able to exit,, fix perens spacing (see 1^(1)), and to add perens around power (see 1^1/2)
//really think about next steps, especially how to handle perentheses enlarging, and pointer with arrows

async function setup() {
   frameRate(60);
   createCanvas(window.innerWidth, window.innerHeight);
   textAlign(CENTER, CENTER);
   rectMode(CENTER);
}

var centerX;
var centerY;
var squareCenterX;
var squareCenterY;
var size;
var squareSize;

var itemPressed;
var input;
var height = "large";
var rows;
var columns;

var pointerInUse= "woarrow";
var pointerSec = 1.1; //time of cycle
var pointerTime = 0; //timer
var pointerShown = 3; // higher number = longer black, but sharper

var currentCalc = 0; //used for object in calcs
var currentItem = 0; //used as column for items inside objects in calcs
var currentGroup = 0; //for every grouping of items, such as inside power. used to push or pull entire sectiuons

const calcs = {
    0: {
        items: [], 
            //for each character, will have:

            // item key, 
            // item name, 
            // xpos, 
            // ypos, 
            // exactLength, 
            // exactHeight, 
            // height ("small" or "large")

            // could also just be ["^", "power"]
        groups: [],
        answer: 0,
        x: 0,
        y: 0,
        absX: 0,
        absY: 0,
        height: 7,
        length: 5
    }
};

const app = {
   screen:[
   Array(96).fill(" "), Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "), Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "), Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "), Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),Array(96).fill(" "),
    ],
   place:{ //where to place inputs
    x:0,
    y:0,
    height: "large", //can be large or small
    exactHeight: 7,
    exactLength: 5,
   },
   pointer:{
        woarrow: { //without arrow
            large:{
                grid:[
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"],
                    ["o","o","o","o","o"]
                ],
                x: function() {
                    return this.grid[0].length;
                },
                y: function() {
                    return this.grid.length;
                }
            },
            small:{ //not the first small pointer that is 5 by 5
                grid:[ //made bigger because some require more space
                    ["o","o","o","o","o","o","o"],
                    ["o","o","o","o","o","o","o"],
                    ["o","o","o","o","o","o","o"],
                    ["o","o","o","o","o","o","o"],
                    ["o","o","o","o","o","o","o"],
                ],
                x: function() {
                    return this.grid[0].length;
                },
                y: function() {
                    return this.grid.length;
                }
            },
        },
        warrow: { //with arrow
            large:{
                grid:[
                    ["o","o","o","o","o"],
                    ["o"," ","o","o","o"],
                    ["o"," "," ","o","o"],
                    ["o"," "," "," ","o"],
                    ["o"," "," ","o","o"],
                    ["o"," ","o","o","o"],
                    ["o","o","o","o","o"]
                ],
                x: function() {
                    return this.grid[0].length;
                },
                y: function() {
                    return this.grid.length;
                }
            },
            small:{
                grid:[
                    ["o","o","o","o"],
                    ["o"," ","o","o"],
                    ["o"," "," ","o"],
                    ["o"," ","o","o"],
                    ["o","o","o","o"],
                ],
                x: function() {
                    return this.grid[0].length;
                },
                y: function() {
                    return this.grid.length;
                }
            },
        }
    },
   empty:{
        large:{
            grid:[
                ["o"," ","o"," ","o"],
                [" "," "," "," "," "],
                ["o"," "," "," ","o"],
                [" "," "," "," "," "],
                ["o"," "," "," ","o"],
                [" "," "," "," "," "],
                ["o"," ","o"," ","o"]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o"," ","o"," ","o"],
                [" "," "," "," "," "],
                ["o"," "," "," ","o"],
                [" "," "," "," "," "],
                ["o"," ","o"," ","o"]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   period:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" ","o","o"," "," "],
                [" ","o","o"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," "],
                [" "," "],
                [" "," "],
                [" "," "],
                ["o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        }
    },
   leftParen:{
        large:{
            grid:[
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" ","o"," "," "," "],
                [" ","o"," "," "," "],
                [" ","o"," "," "," "],
                [" "," ","o"," "," "],
                [" "," "," ","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," "," ","o"," ", " "],
                [" "," ","o"," "," ", " "],
                [" "," ","o"," "," ", " "],
                [" "," ","o"," "," ", " "],
                [" "," "," ","o"," ", " "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        }
    },
   rightParen:{
        large:{
            grid:[
                [" ","o"," "," "," "],
                [" "," ","o"," "," "],
                [" "," "," ","o"," "],
                [" "," "," ","o"," "],
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" ","o"," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" ","o"," "," "," "," "],
                [" "," ","o"," "," "," "],
                [" "," ","o"," "," "," "],
                [" "," ","o"," "," "," "],
                [" ","o"," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   zero:{
        large:{
            grid:[
                [" ","o","o","o"," "],
                ["o"," "," "," ","o"],
                ["o"," "," ","o","o"],
                ["o"," ","o"," ","o"],
                ["o","o"," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" ","o"," "," "],
                ["o"," ","o"," "],
                ["o"," ","o"," "],
                ["o"," ","o"," "],
                [" ","0"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   one:{
        large:{
            grid:[
                [" "," ","o"," "," "],
                [" ","o","o"," "," "],
                [" "," ","o"," "," "],
                [" "," ","o"," "," "],
                [" "," ","o"," "," "],
                [" "," ","o"," "," "],
                [" ","o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" ","o"," "," "],
                ["o","o"," "," "],
                [" ","o"," "," "],
                [" ","o"," "," "],
                ["o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   two:{
        large:{
            grid:[
                [" ","o","o","o"," "],
                ["o"," "," "," ","o"],
                [" "," "," "," ","o"],
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" ","o"," "," "," "],
                ["o","o","o","o","o"]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o"," "," "],
                [" "," ","o"," "],
                [" ","o"," "," "],
                ["o"," "," "," "],
                ["o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   three:{
        large:{
            grid:[
                ["o","o","o","o","o"],
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" "," "," ","o"," "],
                [" "," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o"," "," "],
                [" "," ","o"," "],
                [" ","o"," "," "],
                [" "," ","o"," "],
                ["o","o"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   four:{
        large:{
            grid:[
                [" "," "," ","o"," "],
                [" "," ","o","o"," "],
                [" ","o"," ","o"," "],
                ["o"," "," ","o"," "],
                ["o","o","o","o","o"],
                [" "," "," ","o"," "],
                [" "," "," ","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o"," "," "," "],
                ["o"," ","o"," "],
                ["o","o","o"," "],
                [" "," ","o"," "],
                [" "," ","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   five:{
        large:{
            grid:[
                ["o","o","o","o","o"],
                ["o"," "," "," "," "],
                ["o","o","o","o"," "],
                [" "," "," "," ","o"],
                [" "," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "],
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o","o"," "],
                ["o"," "," "," "],
                ["o","o"," "," "],
                [" "," ","o"," "],
                ["o","o"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   six:{
        large:{
            grid:[
                [" "," ","o","o"," "],
                [" ","o"," "," "," "],
                ["o"," "," "," "," "],
                ["o","o","o","o"," "],
                ["o"," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "],
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" ","o","o"," "],
                ["o"," "," "," "],
                ["o","o","o"," "],
                ["o"," ","o"," "],
                ["o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   seven:{
        large:{
            grid:[
                ["o","o","o","o","o"],
                [" "," "," "," ","o"],
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" ","o"," "," "," "],
                [" ","o"," "," "," "],
                [" ","o"," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o","o"," "],
                [" "," ","o"," "],
                [" ","o"," "," "],
                ["o"," "," "," "],
                ["o"," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   eight:{
        large:{
            grid:[
                [" ","o","o","o"," "],
                ["o"," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "],
                ["o"," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o"," "],
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o","o"," "],
                ["o"," ","o"," "],
                ["o","o","o"," "],
                ["o"," ","o"," "],
                ["o","o","o"," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   nine:{
        large:{
            grid:[
                [" ","o","o","o"," "],
                ["o"," "," "," ","o"],
                ["o"," "," "," ","o"],
                [" ","o","o","o","o"],
                [" "," "," "," ","o"],
                [" "," "," ","o"," "],
                [" ","o","o"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                ["o","o","o"," "],
                ["o"," ","o"," "],
                ["o","o","o"," "],
                [" "," ","o"," "],
                ["o","o"," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   negative:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," ","o","o","o"],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," "," "," "],
                [" ","o","o"," "],
                [" "," "," "," "],
                [" "," "," "," "],
                [" "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   minus:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                ["o","o","o","o","o"],
                [" "," "," "," "," "],
                [" "," "," "," "," "],
                [" "," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," "," "," "],
                [" "," "," "," "],
                ["o","o","o"," "],
                [" "," "," "," "],
                [" "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   plus:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," ","o"," "," "],
                [" "," ","o"," "," "],
                ["o","o","o","o","o"],
                [" "," ","o"," "," "],
                [" "," ","o"," "," "],
                [" "," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," "," "," "],
                [" ","o"," "," "],
                ["o","o","o"," "],
                [" ","o"," "," "],
                [" "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   times:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," ","o"," "," "],
                ["o"," ","o"," ","o"],
                [" ","o","o","o"," "],
                ["o"," ","o"," ","o"],
                [" "," ","o"," "," "],
                [" "," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," ","o"," "," ", " "],
                ["o"," ","o"," ","o", " "],
                [" ","o","o","o"," ", " "],
                ["o"," ","o"," ","o", " "],
                [" "," ","o"," "," ", " "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
   dividedBy:{
        large:{
            grid:[
                [" "," "," "," "," "],
                [" "," "," "," ","o"],
                [" "," "," ","o"," "],
                [" "," ","o"," "," "],
                [" ","o"," "," "," "],
                ["o"," "," "," "," "],
                [" "," "," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
        small:{
            grid:[
                [" "," ","o"," "],
                [" "," ","o"," "],
                [" ","o"," "," "],
                ["o"," "," "," "],
                ["o"," "," "," "]
            ],
            x: function() {
                return this.grid[0].length;
            },
            y: function() {
                return this.grid.length;
            }
        },
    },
};

function draw(){

    //Basic info
    background(30, 112, 115);
    centerX = window.innerWidth/2;
    centerY = window.innerHeight/2;
    size = Math.min(window.innerHeight,window.innerWidth);
    squareSize = size/100;

    pointerTime = pointerTime + 1/frameRate();
    if(pointerTime>pointerSec){pointerTime = 0;}

    noStroke();

    //screen
    for (var j = 0; j<64; j++) {//rows
     for (var i = 0; i<96; i++) {//columns

       //color of square
       if (app.screen[j][i] === " ") {
           fill(125); //white square
       } else {
           fill(0); //black square          
       }

       squareCenterX = centerX - 96/2 * squareSize + i * squareSize;
       squareCenterY = centerY - 64/2 * squareSize + j * squareSize;

       rect(squareCenterX,squareCenterY,squareSize*0.9, squareSize*0.9);
     }
   }

   //pointer
   for (var j = 0; j<app.place.exactHeight; j++) {//rows
     for (var i = 0; i<app.place.exactLength; i++) {//columns

       //color of square
       if (app["pointer"][pointerInUse][app.place.height]["grid"][j][i] === " ") {
           fill(0,0,0,0); //tranparnet square
       } else {
           fill(0,0,0,255*Math.pow((Math.abs(Math.cos(-1+3.14*pointerTime/pointerSec))),pointerShown)); //sin function to make pointer flash         
       }

       squareCenterX = centerX - 96/2 * squareSize + app.place.x * squareSize + i * squareSize;
       squareCenterY = centerY - 64/2 * squareSize + app.place.y * squareSize + j * squareSize;

       rect(squareCenterX,squareCenterY,squareSize*0.9, squareSize*0.9);
     }
   }
}

function keyPressed() {

    //console.log("Key Code: " + key);

    itemPressed = true; //as opposed to nothing or navigation key

    if(key === "."){
        input = "period";
    } else if(key === "("){
        input = "leftParen";
    } else if(key === ")"){
        input = "rightParen";
    } else if(key === "0"){
        input = "zero";
    } else if(key === "1"){
        input = "one";
    } else if (key === "2"){
        input = "two";
    } else if (key === "3"){
        input = "three";
    } else if (key === "4"){
        input = "four";
    } else if (key === "5"){
        input = "five";
    } else if (key === "6"){
        input = "six";
    } else if (key === "7"){
        input = "seven";
    } else if (key === "8"){
        input = "eight";
    } else if (key === "9"){
        input = "nine";
    } else if (key === "_"){
        input = "negative";
    } else if (key === "-"){
        input = "minus";
    } else if (key === "+"){
        input = "plus";
    }else if (key === "*"){
        input = "times";
    }else if (key === "/"){
        input = "dividedBy";
    } else{ //if no item was pressed

        itemPressed = false;

        if(key === "Backspace"){
            input = "delete";
        } else if(key === "Enter"){
            input = key;
        } else if(key === "ArrowLeft"){
            input = key;
        } else if(key === "ArrowRight"){
            input = key;
        } else if(key === "i"){ 
            input = "insert";
        } else if(key === "^"){
            input = "power";
        } else {
            input = "nothing"
        }
    }

    if (input !== "nothing"){ 
        
        pointerTime = 0;

        if(itemPressed === true){ //if actual item added

            AddItem(input, key);

        } else { //some navigation key was pressed (and was relevent)
            if (input === "ArrowLeft" && currentItem !== 0){

                currentItem -= 1;

                //exits out of power
                if(calcs[currentCalc]["items"][currentItem]["itemName"] === "power"){
                    currentItem -= 1;
                }

                RenewDataTo(currentItem);

            } else if (input === "ArrowRight" && !AtEnd(currentItem)){

                currentItem += 1;

                if (AtEnd(currentItem)){ //if right before end, 

                    app.place.x = app.place.x + app.place.exactLength + (app.place.height === "large"); //goes forward length of pointer [one more if in large height]

                } else { //if somewhere in the middle

                    //goes into power
                    if(calcs[currentCalc]["items"][currentItem]["itemName"] === "power"){
                        currentItem += 1;
                    }
                }

                RenewDataTo(currentItem);

            } else if (input === "insert"){

                //["items"].splice([currentItem], 0, key)

            } else if (input === "delete" && !AtEnd(currentItem)){

                //changes dimensions of calc
                calcs[currentCalc]["length"] = calcs[currentCalc]["length"] - app.place.exactLength - (app.place.height === "large");
                
                calcs[currentCalc]["items"].splice(currentItem, 1); //takes out current item

                AddCells(app.place.x, app.place.y, -app.place.exactLength - (app.place.height === "large"), -app.place.exactHeight, "horizontally");

                RenewDataTo(currentItem);

            } else if (input === "Enter"){
                calcs[currentCalc]["answer"] = FindAnswer(calcs[currentCalc]["items"]);

                console.log("ANSWER: " + calcs[currentCalc]["answer"]);
            } else if (input === "power"){

                if((app.place.y-3) < calcs[currentCalc]["y"]){ //if there is no space for power
                    AddRows(app.place.y, 3, 96);
                }

                app.place.height = "small";

            
                /*//adds a "^" without drawing anything  
                if (AtEnd("group", currentItemGroup)){
                    calcs[currentCalc][itemGroups].push([currentItem]);
                } else {
                    calcs[currentCalc][itemGroups].splice(currentItemGroup+1, 0, []);
                }
                currentItemGroup +=1;*/

                calcs[currentCalc]["items"][currentItem] = {
                    itemKey: "^", 
                    itemName: "power", 
                    x: app.place.x, 
                    y: app.place.y, 
                    exactLength: 0, 
                    exactHeight: 0, 
                    height: "small"
                };
                currentItem += 1;

                AddItem("empty", "empty"); //draws empty slot

                /*if(currentItem === calcs[currentCalc]["items"].length){
                    pointerInUse = "warrow";
                }*/

                //make it so that pointer with arrow appears when in small height and not on item (inc. empty slot)

                //make it so that you cn exit a power by pressing right at end

                //make it so that the things in front of the power are moved forward, also change "items" dimensions

            }
        }
    }   
}

function AddItem(item, itemKey){

    //updates dimenions for drawing and for pointer to use
    app.place.exactLength = app[item][app.place.height]["x"]();
    app.place.exactHeight = app[item][app.place.height]["y"]();

    //item is added to item and itemgroup arrays
    calcs[currentCalc]["items"][currentItem] = {
        itemKey: itemKey, 
        itemName: item, 
        x: app.place.x, 
        y: app.place.y, 
        exactLength: app.place.exactLength, 
        exactHeight: app.place.exactHeight, 
        height: app.place.height
    };
    if (AtEnd(currentItem)){
        calcs[currentCalc]["length"] = calcs[currentCalc]["length"] + app.place.exactLength + (app.place.height === "large"); //lengthens length of current calc
    } else{ // if inside
        //when inserting item into small height, might need to move items ahead if item currently there is not same length as insertion
        if(app.place.height === "small" &&  app.place.exactLength !== calcs[currentCalc]["items"][currentItem]["exactLength"]){
            var i = app.place.exactLength - calcs[currentCalc]["items"][currentItem]["exactLength"]; //length to add/subtract
            AddCells(app.place.x,app.place.y,i,Math.sign(i)*app.place.exactHeight, "horizontally");  
        }
    }
    /*calcs[currentCalc]["groups"][currentGroup][]*/

    for(var j = 0; j<app.place.exactHeight; j++) {
        for (var i = 0; i<app.place.exactLength; i++) {
            app.screen[app.place.y+j][app.place.x+i] = app[item][app.place.height]["grid"][j][i];
        }
    }

    if(item !== "empty"){
        currentItem += 1;
        app.place.x = app.place.x + app.place.exactLength + (app.place.height === "large"); //adds columns [plus one more if in large height]
        RenewDataTo(currentItem);
    }
}

function FindAnswer(inputList){
    
    var list = [];

    //list becomes first column of array
    for(var i = 0; i<inputList.length; i++){
        list.push(inputList[i]["itemKey"]);
    }

    if (list[0] === "_"){
        list.unshift("0"); //adds zero to beginning
    }

    //parens
    var j = 0;
    while (list.includes("(") && j<42){

        if(IsNumber(list[list.indexOf("(")-1])){ //if there is number before paren, adds times
            list.splice(list.indexOf("("), 0, "*");
        }

        var parensCount = 1; //right parens add one, left take away one, thus zero means a complete grouping

        searchForParenGrouping:{ //so that break will have a label

            for (var i = list.indexOf("(") + 1; i<(list.length); i++){ //goes from after first right paren to end of list
                if (list[i] === ")"){
                    parensCount -= 1;
                } else if (list[i] === "("){
                    parensCount += 1;
                } 

                if (parensCount === 0){ //if grouping is complete cuz ")"

                    if(IsNumber(list[i+1])){ //if there is number after paren, adds times
                        list.splice(i+1, 0, "*");
                    }

                    var innerList = list.slice(list.indexOf("(") + 1, i);
                    var innerAnswer = FindAnswer(innerList);

                    list.splice(list.indexOf("("), innerList.length + 2, innerAnswer);

                    break searchForParenGrouping;
                }
            }
        }

        j++;
        if(j>40){
            console.error("ERR: PARENS");
        }

    }

    //numbers
    j = 0;
    while (list.some(IsNotDoneConcatenating) && j<42){ //if numbers are not done concatenating

        var whereToStart = list.findIndex(IsNotDoneConcatenating); //finds where to start based on first odd string

        searchForStringGrouping:{ //so that break will have a label

            for (var i = whereToStart; i<(list.length + 1); i++){ //goes from first number inside string to end of list

                if (!IsNumber(list[i]) || i === list.length){ //if grouping is complete cuz found non-number or calc ended

                    var innerList = list.slice(whereToStart, i);
                    var innerConcatenation = innerList.join("");

                    list.splice(whereToStart, i - whereToStart, Number(innerConcatenation));

                    break searchForStringGrouping;
                }
            }
        }

        j++;
        if(j>40){
            console.error("ERR: NUMS");
        }
    }

    j=0;
    while (list.includes("^") && j<42){
        
        var i = list.lastIndexOf("^"); //searches from left because of power stacks

        list.splice(i-1, 3, Math.pow(list[i-1], list[i+1]));

        j++;
        if(j>40){
            console.error("ERR: EXP");
        }
    }

    j=0;
    while ((list.includes("*") || list.includes("/")) && j<42){
        
        var i = list.findIndex((element) => (element === "*" || element === "/"));

        if(list[i] === "*"){
            list.splice(i-1, 3, list[i-1] * list[i+1]);
        } else {
            list.splice(i-1, 3, list[i-1] / list[i+1]);
        }

        j++;
        if(j>40){
            console.error("ERR: MUL/DIV");
        }
    }

    j=0;
    while ((list.includes("+") || list.includes("-")) && j<42){
        
        var i = list.findIndex((element) => (element === "+" || element === "-"));

        if(list[i] === "+"){
            list.splice(i-1, 3, list[i-1] + list[i+1]);
        } else {
            list.splice(i-1, 3, list[i-1] - list[i+1]);
        }

        j++;
        if(j>40){
            console.error("ERR: ADD/SUB");
        }
    }

    if (list.length === 1 && list[0] !== Infinity){
        return Number(list[0]);
    } else {
        console.error("ERR: SYNTAX /// LIST: " + list);
        return "Error";
    }
}

function IsNumber(num){
    //could still be a string with a number inside, could also be "."
    return (num >= 0 || num<0 || num === ".");
}

function IsString(element){
  return !(Number(element) === element);
}

function IsNotDoneConcatenating(element, index){
    return ((index+1) % 2 !== 0 && IsString(element)); //true if odd and string
}

function AtEnd(place){
    return place === calcs[currentCalc]["items"].length;
}

function RenewDataTo(place){
    if(AtEnd(place)){
        app.place.exactLength = app["zero"][app.place.height]["x"]();
        app.place.exactHeight = app["zero"][app.place.height]["y"]();
    } else{
        app.place.x = calcs[currentCalc]["items"][place]["x"];
        app.place.y = calcs[currentCalc]["items"][place]["y"];
        app.place.exactLength = calcs[currentCalc]["items"][place]["exactLength"];
        app.place.exactHeight = calcs[currentCalc]["items"][place]["exactHeight"];
        app.place.height = calcs[currentCalc]["items"][place]["height"];
    }
}

function AddCells(columnPosition, rowPosition, length, height, pushHorizontallyOrVertically){ //if both length and height is negative, deletes cells and pulls horizinatlly/vertically

    //add option for "vertically", now only for "horizontally"

    if (length > 0  && height > 0){
        for(var j = 0;j < height;j++){
            for(var i = 0;i < length;i++){
                app.screen[rowPosition+j].splice(columnPosition+i, 0, " ");
            }
        }
    } else {
        for(var j = 0;j < Math.abs(height);j++){
            for(var i = 0;i < Math.abs(length);i++){
                app.screen[rowPosition+j].splice(columnPosition, 1);

                if(96-app.screen[rowPosition+j].length>0){ //adds " " to end if needed
                    app.screen[rowPosition+j].push(" ");
                }
            }
        }
    }

    //pushes/pulls every item's dimensions if on affected rows
    var i;
    var j;
    for(var k = 0;k < calcs[currentCalc]["items"].length;k++){

        i = calcs[currentCalc]["items"][k][2]; //xPos of item
        j = calcs[currentCalc]["items"][k][3]; //yPos of item

        if(i >= (columnPosition + Math.abs(length)) && j >= rowPosition && j <= (rowPosition + Math.abs(height))){
            calcs[currentCalc]["items"][k][2] += length; //if length is negative, will subtract
        }
    }
}

function AddRows(rowPosition, numberOfRows, lengthOfRows){

    calcs[currentCalc]["height"] = calcs[currentCalc]["height"] + numberOfRows;

    for(var i = 0; i < numberOfRows ; i++){
        app["screen"].splice(rowPosition, 0, Array(lengthOfRows).fill(" "));
    }

    //pushes down every item's dimensions if at or below placement of power
    var j;
    for(var i = 0;i < calcs[currentCalc]["items"].length;i++){

        j = calcs[currentCalc]["items"][i]["y"]; //yPos of item

        if(j >= rowPosition){
            calcs[currentCalc]["items"][i]["y"] += numberOfRows;
        }
    }
}
