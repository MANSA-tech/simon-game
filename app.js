// array bna lo
let gameSeq = []; //game ka pattern store karega
let userSeq = [];//user kya click kar raha hai

let btns = ["yellow","red","purple","green"]; // ye input colors h game mai

let started = false; // currently game start nhi hua hai
let level = 0; // currebt level 0 hai

let h2 = document.querySelector("h2"); // text chng krega like level 1 then level 2 etc.


// GAME START
document.addEventListener("keypress", function(){
    if(started == false){   // key press hui mtlb game start krdo nd level up
        started = true;
        levelUp();
    }
});


// FLASH EFFECT
function btnFlash(btn){  
    btn.classList.add("flash");
    setTimeout(function(){  //250ms tk bs flash rahegi bs fr remove ho jyegi
        btn.classList.remove("flash");
    }, 250);
}


// LEVEL UP
function levelUp(){

    userSeq = [];   // reset every level
    level++;
    h2.innerText = `Level ${level}`; //screen update

    let randIdx = Math.floor(Math.random() * btns.length);//Random index choose hora h
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`); //Us color ka button find

    gameSeq.push(randColor);

    setTimeout(function(){
        btnFlash(randBtn);
    }, 300);
}


// BUTTON CLICK
let allBtns = document.querySelectorAll(".btn");

for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function btnPress(){

    let btn = this;
    btnFlash(btn);

    let userColor = btn.classList[1];  // get color from class
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}


// CHECK ANSWER
function checkAns(idx){

    if(userSeq[idx] === gameSeq[idx]){

        if(userSeq.length === gameSeq.length){
            setTimeout(function(){
                levelUp();
            }, 800);
        }

    } else {

        h2.innerText = `Game Over at Level ${level}! Press any key to restart`;

        document.body.classList.add("game-over");

        setTimeout(function(){
            document.body.classList.remove("game-over");
        }, 300);

        reset();
    }
}


// RESET GAME
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}