let cards = [];
let sum = 0;
let hasBlackjack = false;
let isAlive = false;

let messageEl = document.getElementById("message");
let cardsEl = document.getElementById("cards-el");
let sumEl = document.getElementById("sum-el");

function getRandomCard() {
    let n = Math.floor(Math.random() * 13) + 1;

    if (n === 1) return 11;  
    if (n > 10) return 10;  
    return n;
}

function startGame() {
    isAlive = true;
    hasBlackjack = false;
    cards = [];

    let first = getRandomCard();
    let second = getRandomCard();

    cards.push(first, second);
    sum = first + second;

    renderGame();
}

function renderGame() {
    // Clear previous cards
    cardsEl.innerHTML = "";

    // Beautiful animated card display
    cards.forEach(card => {
        let span = document.createElement("span");
        span.textContent = card;
        cardsEl.appendChild(span);
    });

    sumEl.textContent = sum;

    if (sum < 21) {
        messageEl.textContent = "Draw a new card?";
        messageEl.className = "msg playing";
    } 
    else if (sum === 21) {
        messageEl.textContent = "🎉 BLACKJACK! You Win!";
        messageEl.className = "msg win";
        hasBlackjack = true;
    } 
    else {
        messageEl.textContent = "💀 You're out! Try again.";
        messageEl.className = "msg lose";
        isAlive = false;
    }
}

function newCard() {
    if (isAlive && !hasBlackjack) {
        let card = getRandomCard();
        cards.push(card);
        sum += card;
        renderGame();
    }
}