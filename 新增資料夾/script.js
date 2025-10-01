document.addEventListener('DOMContentLoaded', () => {
    const EMOJIS = ['ðŸš€', 'ðŸŒ', 'â­', 'ðŸ’¡', 'ðŸ–¥', 'âš™ï¸', 'â¤ï¸', 'ðŸŽ²'];
    const GRID_SIZE = 4;

    const gameBoard = document.getElementById('game-board');
    const movesCount = document.getElementById('moves-count');
    const restartBtn = document.getElementById('restart-btn');
    const winRestartBtn = document.getElementById('win-restart-btn');
    const winModal = document.getElementById('win-modal');
    const finalMoves = document.getElementById('final-moves');

    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let lockBoard = false;

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    function createGameBoard() {
        gameBoard.innerHTML = '';
        matchedPairs = 0;
        moves = 0;
        updateMoves();

        const symbolPairs = [...EMOJIS, ...EMOJIS];
        const shuffledSymbols = shuffle(symbolPairs);

        shuffledSymbols.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.symbol = symbol;
            card.dataset.index = index;

            card.innerHTML = `
                <div class="card-face card-front">${symbol}</div>
                <div class="card-face card-back"></div>
            `;

            card.addEventListener('click', handleCardClick);
            gameBoard.appendChild(card);
            cards.push(card);
        });
    }

    function handleCardClick(e) {
        if (lockBoard) return;
        const clickedCard = e.currentTarget;
        if (clickedCard === flippedCards[0]) return;

        clickedCard.classList.add('flipped');
        flippedCards.push(clickedCard);

        if (flippedCards.length === 2) {
            incrementMove();
            checkForMatch();
        }
    }

    function checkForMatch() {
        lockBoard = true;
        const [cardOne, cardTwo] = flippedCards;

        if (cardOne.dataset.symbol === cardTwo.dataset.symbol) {
            disableMatchedCards();
        } else {
            unflipMismatchedCards();
        }
    }

    function disableMatchedCards() {
        const [cardOne, cardTwo] = flippedCards;
        cardOne.removeEventListener('click', handleCardClick);
        cardTwo.removeEventListener('click', handleCardClick);
        cardOne.classList.add('matched');
        cardTwo.classList.add('matched');
        
        matchedPairs++;
        resetBoard();
        checkForWin();
    }

    function unflipMismatchedCards() {
        setTimeout(() => {
            const [cardOne, cardTwo] = flippedCards;
            cardOne.classList.remove('flipped');
            cardTwo.classList.remove('flipped');
            resetBoard();
        }, 1000);
    }

    function resetBoard() {
        [flippedCards, lockBoard] = [[], false];
    }

    function incrementMove() {
        moves++;
        updateMoves();
    }

    function updateMoves() {
        movesCount.textContent = moves;
    }

    function checkForWin() {
        if (matchedPairs === EMOJIS.length) {
            setTimeout(() => {
                finalMoves.textContent = moves;
                winModal.classList.remove('hidden');
            }, 500);
        }
    }

    function startGame() {
        cards = [];
        flippedCards = [];
        winModal.classList.add('hidden');
        createGameBoard();
    }

    restartBtn.addEventListener('click', startGame);
    winRestartBtn.addEventListener('click', startGame);

    // Initial game start
    startGame();
});