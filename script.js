
document.addEventListener("DOMContentLoaded", function () {

    // GET CANVAS
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    // GAME SETTINGS
    const box = 20;
    const total = 20;

    let snake = [];
    let food = {};
    let score = 0;
    let direction = "RIGHT";
    let nextDirection = "RIGHT";
    let gameInterval = null;
    let playing = false;

    // SAFE HIGH SCORE STORAGE
    let highScore = 0;

    try {
        highScore = Number(localStorage.getItem("snakeBest")) || 0;
    } catch (error) {
        highScore = 0;
    }

    document.getElementById("highScore").textContent = highScore;

    // CREATE FOOD
    function createFood() {

        let newFood;

        do {
            newFood = {
                x: Math.floor(Math.random() * total),
                y: Math.floor(Math.random() * total)
            };

        } while (snake.some(part =>
            part.x === newFood.x &&
            part.y === newFood.y
        ));

        food = newFood;
    }

    // DRAW GAME
    function drawGame() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // DRAW GRID
        ctx.strokeStyle = "#eadcf3";
        ctx.lineWidth = 1;

        for (let i = 0; i <= canvas.width; i += box) {

            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }

        // DRAW SNAKE
        snake.forEach((part, index) => {

            ctx.fillStyle =
                index === 0 ? "#ad72d0" : "#d8a7eb";

            ctx.fillRect(
                part.x * box + 2,
                part.y * box + 2,
                box - 4,
                box - 4
            );

        });

        // DRAW FOOD
        ctx.font = "18px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "🍓",
            food.x * box + 10,
            food.y * box + 10
        );
    }

    // START GAME
    function startGame() {

        if (playing) return;

        if (gameInterval !== null) {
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

    // MOVE SNAKE
    function moveSnake() {

        direction = nextDirection;

        let head = {
            x: snake[0].x,
            y: snake[0].y
        };

        if (direction === "UP") head.y--;
        if (direction === "DOWN") head.y++;
        if (direction === "LEFT") head.x--;
        if (direction === "RIGHT") head.x++;

        // CHECK FOOD
        let eatFood =
            head.x === food.x &&
            head.y === food.y;

        // CHECK WALL
        if (
            head.x < 0 ||
            head.x >= total ||
            head.y < 0 ||
            head.y >= total
        ) {
            gameOver();
            return;
        }

        // CHECK BODY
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

        // EAT FOOD
        if (eatFood) {

            score += 10;

            document.getElementById("score").textContent = score;

            if (score > highScore) {

                highScore = score;

                try {
                    localStorage.setItem("snakeBest", highScore);
                } catch (error) {
                    console.log("High score cannot be saved.");
                }

                document.getElementById("highScore").textContent =
                    highScore;
            }

            createFood();

        } else {

            snake.pop();

        }

        drawGame();
    }

    // CHANGE DIRECTION
    function changeDirection(newDirection) {

        if (!playing) return;

        if (
            (newDirection === "UP" && direction !== "DOWN") ||
            (newDirection === "DOWN" && direction !== "UP") ||
            (newDirection === "LEFT" && direction !== "RIGHT") ||
            (newDirection === "RIGHT" && direction !== "LEFT")
        ) {
            nextDirection = newDirection;
        }
    }

    // KEYBOARD CONTROLS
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

    // PAUSE GAME
    function pauseGame() {

        if (!playing) return;

        clearInterval(gameInterval);

        gameInterval = null;

        playing = false;

        document.getElementById("message").textContent =
            "Game Paused ⏸️";
    }

    // RESTART GAME
    function restartGame() {

        clearInterval(gameInterval);

        gameInterval = null;

        playing = false;

        startGame();
    }

    // GAME OVER
    function gameOver() {

        clearInterval(gameInterval);

        gameInterval = null;

        playing = false;

        document.getElementById("message").textContent =
            "Game Over! Your score: " + score + " 💗";
    }

    // MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS
    window.startGame = startGame;
    window.pauseGame = pauseGame;
    window.restartGame = restartGame;
    window.changeDirection = changeDirection;

    // INITIAL DISPLAY
    snake = [
        { x: 5, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 10 }
    ];

    createFood();
    drawGame();

});
