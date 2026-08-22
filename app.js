let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "yellow", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");


// START GAME
document.addEventListener("keydown", function () {

    if (started === false) {

        started = true;

        levelUp();
    }

});



// FLASH BUTTON
function gameFlash(btn) {

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);

}


// USER FLASH
function userFlash(btn) {

    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 150);

}



// LEVEL UP
function levelUp() {

    userSeq = [];

    level++;

    h2.innerText = `Level ${level}`;

   
    let randIdx = Math.floor(Math.random() * btns.length);

    let randColor = btns[randIdx];

    gameSeq.push(randColor);

    
    playSequence();

}



// PLAY ENTIRE SEQUENCE
function playSequence() {

    let i = 0;

    let interval = setInterval(function () {

        let color = gameSeq[i];

        let btn = document.querySelector(`#${color}`);

        gameFlash(btn);

        i++;

        if (i === gameSeq.length) {
            clearInterval(interval);
        }

    }, 600);

}



// CHECK ANSWER

function checkAns(idx) {

    // Wrong answer
    if (userSeq[idx] !== gameSeq[idx]) {

        h2.innerHTML =
            `Game Over! Your score was <b>${level}</b><br>
             Press any key to restart.`;

        document.body.classList.add("game-over");

        setTimeout(function () {
            document.body.classList.remove("game-over");
        }, 200);

        reset();

        return;
    }


    // Entire sequence completed correctly
    if (userSeq.length === gameSeq.length) {

        setTimeout(function () {

            levelUp();

        }, 1000);

    }

}



// BUTTON PRESS
function btnPress() {

    if (started === false) {
        return;
    }

    let btn = this;

    userFlash(btn);

    let userColor = btn.id;

    userSeq.push(userColor);

    checkAns(userSeq.length - 1);

}



// ADD CLICK EVENTS
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {

    btn.addEventListener("click", btnPress);

}



// RESET
function reset() {

    started = false;

    gameSeq = [];

    userSeq = [];

    level = 0;

}