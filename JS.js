let gameSeq = [];
let userSeq = [];

let btns = ["red","yellow","purple","green"];
let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector('h2');

let startBtn =document.querySelector('.circle');

let startGame = startBtn.addEventListener("click",function(){
    if(started == false){
        started = true;
        for (let btn of allBtns) {
            btn.classList.remove("disabled");
        }
        levelUp();
    }
});
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },150);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`

    let randidx = Math.floor(Math.random() * 3);
    let randColor = btns[randidx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,400)
        }
    } else{
        h2.innerHTML = `<b>!!Game Over!!</b><br> Your Score was ${level}`;
        document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
        document.querySelector('body').style.backgroundColor="#CAD2C5";
        },300);
        resetGame();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn)

    userColor = btn.getAttribute('id');
    userSeq.push(userColor);

    checkAns(userSeq.length -1);
}

let allBtns = document.querySelectorAll('.btn');
for (btn of allBtns){
    btn.addEventListener("click",btnPress)
}

function resetGame(){
    started = false;
    userSeq=[];
    gameSeq=[];
    level=0;
    for (let btn of allBtns) {
        btn.classList.add("disabled");
    }
}