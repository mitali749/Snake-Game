let board =document.querySelector(".board");
let FoodX;
let FoodY;
let snakeBody=[];
let snakeX=3;
let snakeY=5;
let velocityX=0;
let velocityY=0;
let gameOver=false;
let setIntervalID;
let gameOverSound=new Audio("gameover.mp3");
let turnSound=new Audio("TurnSound.mp3");
let eatSound=new Audio("EatSound.mp3");

function randomFoodPosition(){
    FoodX=Math.floor(Math.random()*14)+1;
    FoodY=Math.floor(Math.random()*14)+1;
}
function moveSnake(e){
    if(e.key==="ArrowUp" && velocityY!=1){
        velocityX=0;
        velocityY=-1;
        turnSound.play();
}
    else if(e.key==="ArrowDown" && velocityY!=-1){
        velocityX=0; 
        velocityY=1;
        turnSound.play();
}
    else if(e.key==="ArrowLeft" && velocityX!=1){
        velocityX=-1;
        velocityY=0;
        turnSound.play();
}
    else if(e.key==="ArrowRight" && velocityX!=-1){
        velocityX=1;
        velocityY=0;
        turnSound.play();
}
}
function showGameOver(){
    clearInterval(setIntervalID);
    gameOverSound.play();
     alert("Game Over");
    document.removeEventListener("keydown",moveSnake);
}
function main(){ 
    if(gameOver){
        return showGameOver();
    }
    if(snakeX===FoodX && snakeY===FoodY){
        randomFoodPosition();
        eatSound.play();
        snakeBody.push({x:snakeX,y:snakeY});
}
for(let i=snakeBody.length-1;i>0;i--){
    snakeBody[i]=snakeBody[i-1];
}

let setHtml=`<div class="food" style="grid-area: ${FoodY}/${FoodX};"></div>`
snakeX+=velocityX;
snakeY+=velocityY;
snakeBody[0]={x:snakeX,y:snakeY}; 

for(let i=0;i<snakeBody.length;i++){
    setHtml+=`<div class="snake-head" id="div${i}" style="grid-area: ${snakeBody[i].y}/${snakeBody[i].x};"></div>`
    if(i!==0 && snakeBody[0].x===snakeBody[i].x && snakeBody[0].y===snakeBody[i].y){
        gameOver=true;
}
}
if(snakeX<=0 || snakeX>14 || snakeY<=0 || snakeY>14){
    gameOver=true;
}
board.innerHTML=setHtml
}
randomFoodPosition();
main()
setIntervalID=setInterval(main,200);
document.addEventListener("keydown",moveSnake)
function reset(){
    location.reload();
}