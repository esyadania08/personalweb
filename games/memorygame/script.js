const emojis = [

    "🐱", "🐶", "🐰", "🐼",

    "🐱", "🐶", "🐰", "🐼",

    "🐸", "🦋", "🌸", "🍓",

    "🐸", "🦋", "🌸", "🍓"

];

let cards = [];

let selected = [];

let moves = 0;

let locked = false;

function startGame() {

    cards = [...emojis].sort(() => Math.random() - 0.5);

    selected = [];

    moves = 0;

    locked = false;

    document.getElementById("moves").textContent = moves;

    document.getElementById("message").textContent = "";

    const board = document.getElementById("gameBoard");

    board.innerHTML = "";

    cards.forEach((emoji, index) => {

        const card = document.createElement("button");

        card.className = "card";

        card.textContent = "?";

        card.onclick = () => flipCard(card, emoji);

        board.appendChild(card);

    });

}

function flipCard(card, emoji) {

    if (locked || card.textContent !== "?") return;

    card.textContent = emoji;

    selected.push(card);

    if (selected.length === 2) {

        moves++;

        document.getElementById("moves").textContent = moves;

        locked = true;

        if (selected[0].textContent === selected[1].textContent) {

            selected = [];

            locked = false;

            if ([...document.querySelectorAll(".card")]

                .every(c => c.textContent !== "?")) {

                document.getElementById("message").textContent =

                    "Congratulations! You Win! ♡";

            }

        } else {

            setTimeout(() => {

                selected.forEach(c => c.textContent = "?");

                selected = [];

                locked = false;

            }, 800);

        }

    }

}

function restartGame() {

    startGame();

}

startGame();