
const gameBoard = function () {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setBoard = (index, symbol) => {
        if (board[index] === "") {
            board[index] = symbol;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return { getBoard, setBoard, resetBoard };
};

const player = (name, symbol) => {
    return { name, symbol };
};


const gameController = function () {
    const board = gameBoard();
    const player1 = player("Player 1", "X");
    const player2 = player("Player 2", "O");

    let currentPlayer = player1;
    let isGameOver = false;


    const modal = document.getElementById('winner-modal');
    const winnerText = document.getElementById('winner-text');

    const switchPlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    };

    const checkWin = () => {
        const b = board.getBoard();
        const s = currentPlayer.symbol;
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        return winPatterns.some(pattern =>
            pattern.every(index => b[index] === s)
        );
    };

    const checkDraw = () => {
        return board.getBoard().every(cell => cell !== "");
    };

    const showResult = (message) => {
        winnerText.textContent = message;
        modal.classList.add('show');
        isGameOver = true;
    };

    const playRound = (index) => {
        if (isGameOver) return;

        if (board.setBoard(index, currentPlayer.symbol)) {
            if (checkWin()) {
                showResult(`${currentPlayer.name} wins!`);
            } else if (checkDraw()) {
                showResult("It's a Draw!");
            } else {
                switchPlayer();
            }
        }
    };

    const resetGame = () => {
        board.resetBoard();
        currentPlayer = player1;
        isGameOver = false;
        modal.classList.remove('show');
    };

    return { playRound, resetGame, board };
};


const game = gameController();


const renderBoard = () => {
    const cells = document.querySelectorAll(".cell");
    const currentBoard = game.board.getBoard();
    cells.forEach((cell, index) => {
        cell.textContent = currentBoard[index];
    });
};


document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.addEventListener("click", () => {
        game.playRound(index);
        renderBoard();
    });
});


const resetElements = [
    document.getElementById("resetBtn"),
    document.querySelector(".modal-content button")
];

resetElements.forEach(btn => {
    if (btn) {
        btn.addEventListener("click", () => {
            game.resetGame();
            renderBoard();
        });
    }
});