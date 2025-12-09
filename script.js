const cards = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', 'E', 'E', 'F', 'F', 'G', 'G', 'H', 'H'];
let flippedCards = [];
let matchedCards = [];
let isLocked = false;

function shuffle(array) {
  let currentIndex = array.length, temporaryValue, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    temporaryValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }

  return array;
}

function createGameBoard() {
  const gameBoard = document.getElementById('game-board');
  const shuffledCards = shuffle(cards);

  for (let i = 0; i < shuffledCards.length; i++) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = shuffledCards[i];
    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  }
}

function flipCard() {
  if (isLocked) return;
  if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
    this.classList.add('flipped');
    this.textContent = this.dataset.value;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
      isLocked = true;
      setTimeout(checkForMatch, 1000);
    }
  }
}

function checkForMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.value === card2.dataset.value) {
    card1.removeEventListener('click', flipCard);
    card2.removeEventListener('click', flipCard);
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedCards.push(card1, card2);
    if (matchedCards.length === cards.length) {
      document.getElementById('win-message').style.display = 'block';
    }
  } else {
    card1.classList.remove('flipped');
    card1.textContent = '';
    card2.classList.remove('flipped');
    card2.textContent = '';
  }

  flippedCards = [];
  isLocked = false;
}

createGameBoard();
