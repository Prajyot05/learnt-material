//Game Constants & Variables
let inputDirection = {x : 0, y : 0};
const foodSound = new Audio('music/food.mp3');
const gameOverSound = new Audio('music/gameOver.mp3');
const moveSound = new Audio('music/move.mp3');
const musicSound = new Audio('music/music.mp3');
let speed  = 10;
let score = 0;
let lastPaintTime = 0;
let snakeArr = [{x : 13, y : 15}];
apple = {x : 6, y : 7};

//Game Logic
function main(currentTime){
    window.requestAnimationFrame(main);
    if((currentTime - lastPaintTime) / 1000 < 1 / speed){
        return;
    }
    lastPaintTime = currentTime;
    gameEngine();
}

function isCollide(snake){
    for(let i = 1; i < snakeArr.length; i++){
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
    }
    if(snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0){
        return true;
    }
    else{
         return false;
    }
}

function gameEngine(){
    //Collisions
    if(isCollide(snakeArr)){
        gameOverSound.play();
        musicSound.pause();
        inputDirection = {x : 0, y : 0};
        alert("Game Over. Press any key to play again!");
        snakeArr = [{x : 13, y : 15}];
        musicSound.play();
        score = 0;
        scoreBox.innerHTML = "Score : 0";
    }

    //Regenerating the Apple
    if(snakeArr[0].y === apple.y && snakeArr[0].x === apple.x){
        foodSound.play();
        score ++;
        scoreBox.innerHTML = "Score: " + score;
        snakeArr.unshift({x : snakeArr[0].x + inputDirection.x, y : snakeArr[0].y + inputDirection.y});
        let a = 12;
        let b = 16;
        apple = {x : 2 + Math.round(a + (b - a) * Math.random()), y : 2 + Math.round(a + (b - a) * Math.random())};

    }

    //Moving The snake
    for(let i = snakeArr.length - 2; i >= 0; i--){
        const element = snakeArr[i];
        snakeArr[i + 1] = {...snakeArr[i]};
    }

    snakeArr[0].x += inputDirection.x;
    snakeArr[0].y += inputDirection.y;

    //Displaying the Snake
    board.innerHTML = "";
    snakeArr.forEach((e, index) => {
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        if(index === 0){
            snakeElement.classList.add('head');
        }
        else{
            snakeElement.classList.add('snake');
        }

        board.appendChild(snakeElement);
    });

    //Displaying the Apple
    snakeArr.forEach((e, index) => {
        apple.Element = document.createElement('div');
        apple.Element.style.gridRowStart = apple.y;
        apple.Element.style.gridColumnStart = apple.x;
        apple.Element.classList.add('apple');
        board.appendChild(apple.Element);
    });
}




//Main logic starts here
window.requestAnimationFrame(main);
window.addEventListener('keydown', e =>{
    inputDirection = {x : 0, y : 1} // Starts the game
    moveSound.play();
    switch (e.key) {
        case "ArrowUp":
            inputDirection.x = 0;
            inputDirection.y = -1;
            break;

        case "ArrowDown":
            inputDirection.x = 0;
            inputDirection.y = 1;
            break;

        case "ArrowRight":
            inputDirection.x = 1;
            inputDirection.y = 0;
            break;

        case "ArrowLeft":
            inputDirection.x = -1;
            inputDirection.y = 0;
            break;
    
        default:
            break;
    }
});