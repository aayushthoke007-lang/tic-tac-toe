// script.js

// ── PAGE NAVIGATION ──
const pages = {
    home: document.getElementById('page-home'),
    bot:  document.getElementById('page-bot'),
    friend: document.getElementById('page-friend'),
};

function showPage(name) {
    Object.entries(pages).forEach(([key, el]) => {
        if (key === name) {
            el.classList.remove('exit');
            el.classList.add('active');
        } else if (el.classList.contains('active')) {
            el.classList.add('exit');
            setTimeout(() => {
                el.classList.remove('active', 'exit');
            }, 400);
        }
    });
}

// ── PARTICLES ──
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#00f2ff', '#ff00c8', '#00ff88', '#ffffff'];
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
        p.style.animationDuration = (Math.random() * 12 + 8) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
}
createParticles();

// ── WINNING COMBOS ──
const WINS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkWinner(board) {
    for (const [a,b,c] of WINS) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) return [a,b,c];
    }
    return null;
}

// ── SCORE BUMP ──
function bumpScore(el) {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 200);
}

// ─────────────────────────────────────────────
//  VS BOT GAME
// ─────────────────────────────────────────────
let botBoard = Array(9).fill(null);
let botActive = true;
let botDifficulty = 'easy';
let scores = { you: 0, draw: 0, bot: 0 };
let botThinking = false;

const botCells = document.querySelectorAll('#board-bot .cell');
const botStatus = document.getElementById('status-bot');
const scoreYou  = document.getElementById('score-you');
const scoreDraw = document.getElementById('score-draw');
const scoreBotEl = document.getElementById('score-bot');

// Difficulty buttons
document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        botDifficulty = btn.dataset.diff;
        resetBotGame();
    });
});

function resetBotGame() {
    botBoard = Array(9).fill(null);
    botActive = true;
    botThinking = false;
    botStatus.textContent = "Your turn — play X";
    botCells.forEach(c => {
        c.textContent = '';
        c.classList.remove('x', 'o', 'win');
    });
}

document.getElementById('restart-bot').addEventListener('click', resetBotGame);

document.getElementById('board-bot').addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !botActive || botThinking) return;
    const idx = parseInt(cell.dataset.index);
    if (botBoard[idx]) return;

    placeMove('X', idx, botBoard, botCells);
    const win = checkWinner(botBoard);
    if (win) { endBotGame('X', win); return; }
    if (botBoard.every(c => c)) { endBotGame(null); return; }

    // Bot's turn
    botActive = false;
    botThinking = true;
    botStatus.innerHTML = `Bot is thinking<span class="thinking-dots"><span>.</span><span>.</span><span>.</span></span>`;

    const delay = 400 + Math.random() * 400;
    setTimeout(() => {
        const botIdx = getBotMove(botBoard, botDifficulty);
        placeMove('O', botIdx, botBoard, botCells);
        botThinking = false;
        const win2 = checkWinner(botBoard);
        if (win2) { endBotGame('O', win2); return; }
        if (botBoard.every(c => c)) { endBotGame(null); return; }
        botActive = true;
        botStatus.textContent = "Your turn — play X";
    }, delay);
});

function endBotGame(winner, combo) {
    botActive = false;
    if (winner === 'X') {
        botStatus.textContent = "🎉 You Win!";
        scores.you++;
        scoreYou.textContent = scores.you;
        bumpScore(scoreYou);
    } else if (winner === 'O') {
        botStatus.textContent = "🤖 Bot Wins!";
        scores.bot++;
        scoreBotEl.textContent = scores.bot;
        bumpScore(scoreBotEl);
    } else {
        botStatus.textContent = "🤝 It's a Draw!";
        scores.draw++;
        scoreDraw.textContent = scores.draw;
        bumpScore(scoreDraw);
    }
    if (combo) combo.forEach(i => botCells[i].classList.add('win'));
}

// ── BOT AI ──
function getBotMove(board, diff) {
    if (diff === 'easy') return getEasyMove(board);
    return getHardMove(board);
}

function getEasyMove(board) {
    // 50% chance random, 50% chance smart
    if (Math.random() < 0.5) {
        const empty = board.map((v,i) => v ? null : i).filter(i => i !== null);
        return empty[Math.floor(Math.random() * empty.length)];
    }
    return getHardMove(board);
}

function getHardMove(board) {
    // 1. Win if possible
    const win = findWinningMove(board, 'O');
    if (win !== -1) return win;
    // 2. Block player
    const block = findWinningMove(board, 'X');
    if (block !== -1) return block;
    // 3. Take center
    if (!board[4]) return 4;
    // 4. Take corner
    const corners = [0,2,6,8].filter(i => !board[i]);
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    // 5. Any empty
    const empty = board.map((v,i) => v ? null : i).filter(i => i !== null);
    return empty[Math.floor(Math.random() * empty.length)];
}

function findWinningMove(board, player) {
    for (const [a,b,c] of WINS) {
        const line = [board[a], board[b], board[c]];
        const indices = [a,b,c];
        const playerCount = line.filter(v => v === player).length;
        const emptyIdx = indices.find(i => !board[i]);
        if (playerCount === 2 && emptyIdx !== undefined) return emptyIdx;
    }
    return -1;
}

// ─────────────────────────────────────────────
//  VS FRIEND GAME
// ─────────────────────────────────────────────
let friendBoard = Array(9).fill(null);
let friendActive = true;
let friendPlayer = 'X';
let fscores = { p1: 0, draw: 0, p2: 0 };

const friendCells = document.querySelectorAll('#board-friend .cell');
const friendStatus = document.getElementById('status-friend');
const scoreP1   = document.getElementById('score-p1');
const scoreFdraw = document.getElementById('score-fdraw');
const scoreP2   = document.getElementById('score-p2');

function resetFriendGame() {
    friendBoard = Array(9).fill(null);
    friendActive = true;
    friendPlayer = 'X';
    friendStatus.textContent = "Player X's Turn";
    friendCells.forEach(c => {
        c.textContent = '';
        c.classList.remove('x', 'o', 'win');
    });
}

document.getElementById('restart-friend').addEventListener('click', resetFriendGame);

document.getElementById('board-friend').addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !friendActive) return;
    const idx = parseInt(cell.dataset.index);
    if (friendBoard[idx]) return;

    placeMove(friendPlayer, idx, friendBoard, friendCells);
    const win = checkWinner(friendBoard);
    if (win) {
        friendActive = false;
        const winner = friendPlayer;
        friendStatus.textContent = winner === 'X' ? "🏆 Player 1 (X) Wins!" : "🏆 Player 2 (O) Wins!";
        win.forEach(i => friendCells[i].classList.add('win'));
        if (winner === 'X') {
            fscores.p1++;
            scoreP1.textContent = fscores.p1;
            bumpScore(scoreP1);
        } else {
            fscores.p2++;
            scoreP2.textContent = fscores.p2;
            bumpScore(scoreP2);
        }
        return;
    }
    if (friendBoard.every(c => c)) {
        friendActive = false;
        friendStatus.textContent = "🤝 It's a Draw!";
        fscores.draw++;
        scoreFdraw.textContent = fscores.draw;
        bumpScore(scoreFdraw);
        return;
    }
    friendPlayer = friendPlayer === 'X' ? 'O' : 'X';
    friendStatus.textContent = `Player ${friendPlayer}'s Turn`;
});

// ── SHARED PLACE MOVE ──
function placeMove(player, idx, board, cells) {
    board[idx] = player;
    cells[idx].textContent = player;
    cells[idx].classList.add(player.toLowerCase());
}

// ── MENU NAVIGATION ──
document.getElementById('btn-vs-bot').addEventListener('click', () => {
    resetBotGame();
    showPage('bot');
});
document.getElementById('btn-vs-friend').addEventListener('click', () => {
    resetFriendGame();
    showPage('friend');
});
document.getElementById('back-from-bot').addEventListener('click', () => showPage('home'));
document.getElementById('back-from-friend').addEventListener('click', () => showPage('home'));