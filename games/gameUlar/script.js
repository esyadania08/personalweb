// Get Canvas

const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

// Game Settings

const box = 20;

let snake = [];

let food = {};

let score = 0;

let highScore = Number(localStorage.getItem("snakeBest")) || 0;

let direction = "RIGHT";

let nextDirection = "RIGHT";

let gameInterval = null;

let playing = false;

// Display High Score

document.getElementById("highScore").textContent = highScore;

// Create Food

function createFood() {

    let newFood;

    do {

        newFood = {

            x: Math.floor(Math.random() * 20),

            y: Math.floor(Math.random() * 20)

        };

    } while (snake.some(part =>

        part.x === newFood.x &&

        part.y === newFood.y

    ));

    food = newFood;

}

// Draw Game

function drawGame() {

    ctx.clearRect(0, 0, 400, 400);

    // Draw Grid

    ctx.strokeStyle = "#f0e4f7";

    for (let i = 0; i <= 400; i += box) {

        ctx.beginPath();

        ctx.moveTo(i, 0);

        ctx.lineTo(i, 400);

        ctx.stroke();

        ctx.beginPath();

        ctx.moveTo(0, i);

        ctx.lineTo(400, i);

        ctx.stroke();

    }

    // Draw Snake

    snake.forEach((part, index) => {

        ctx.fillStyle =

            index === 0 ? "#ad72d0" : "#d8a7eb";

        ctx.fillRect(

            part.x * box + 1,

            part.y * box + 1,

            box - 2,

            box - 2

        );

    });

    // Draw Food

    ctx.font = "18px Arial";

    ctx.textAlign = "center";

    ctx.textBaseline = "middle";

    ctx.fillText(

        "🍓",

        food.x * box + 10,

        food.y * box + 10

    );

}

// Start Game

function startGame() {

    if (playing) return;

    if (gameInterval) {

        clearInterval(gameInterval);

    }

    snake = [

        { x: 5, y: 10 },

        { x: 4, y: 10 },

        { x: 3, y: 10 }

    ];

    direction = "RIGHT";

    nextDirection = "RIGHT";

    score = 0;

    document.getElementById("score").textContent = score;

    createFood();

    playing = true;

    document.getElementById("message").textContent =

        "Good luck! Catch the strawberries! 🍓";

    drawGame();

    gameInterval = setInterval(moveSnake, 150);

}

// Move Snake

function moveSnake() {

    direction = nextDirection;

    let head = {

        x: snake[0].x,

        y: snake[0].y

    };

    // Movement

    if (direction === "UP") head.y--;

    if (direction === "DOWN") head.y++;

    if (direction === "LEFT") head.x--;

    if (direction === "RIGHT") head.x++;

    // Check Food

    let eatFood =

        head.x === food.x &&

        head.y === food.y;

    // Check Wall

    if (

        head.x < 0 ||

        head.x >= 20 ||

        head.y < 0 ||

        head.y >= 20

    ) {

        gameOver();

        return;

    }

    // Check Body

    let body = eatFood ? snake : snake.slice(0, -1);

    let hitBody = body.some(part =>

        part.x === head.x &&

        part.y === head.y

    );

    if (hitBody) {

        gameOver();

        return;

    }

    snake.unshift(head);

    if (eatFood) {

        score += 10;

        document.getElementById("score").textContent = score;

        if (score > highScore) {

            highScore = score;

            localStorage.setItem("snakeBest", highScore);

            document.getElementById("highScore").textContent =

                highScore;

        }

        createFood();

    } else {

        snake.pop();

    }

    drawGame();

}

// Change Direction

function changeDirection(newDirection) {

    if (!playing) return;

    if (

        newDirection === "UP" && direction !== "DOWN" ||

        newDirection === "DOWN" && direction !== "UP" ||

        newDirection === "LEFT" && direction !== "RIGHT" ||

        newDirection === "RIGHT" && direction !== "LEFT"

    ) {

        nextDirection = newDirection;

    }

}

// Keyboard Controls

document.addEventListener("keydown", function(event) {

    const keys = {

        ArrowUp: "UP",

        ArrowDown: "DOWN",

        ArrowLeft: "LEFT",

        ArrowRight: "RIGHT"

    };

    if (keys[event.key]) {

        event.preventDefault();

        changeDirection(keys[event.key]);

    }

});

// Pause Game

function pauseGame() {

    if (!playing) return;

    clearInterval(gameInterval);

    gameInterval = null;

    playing = false;

    document.getElementById("message").textContent =

        "Game Paused ⏸️";

}

// Restart Game

function restartGame() {

    clearInterval(gameInterval);

    gameInterval = null;

    playing = false;

    startGame();

}

// Game Over

function gameOver() {

    clearInterval(gameInterval);

    gameInterval = null;

    playing = false;

    document.getElementById("message").textContent =

        "Game Over! Your score: " + score + " 💗";

}