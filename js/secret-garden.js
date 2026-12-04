// ========================================
// 1. CONNECT JAVASCRIPT TO HTML ELEMENTS
// ========================================

const gate = document.getElementById("gate");
const treasure = document.getElementById("treasureChest");
const keeperDialogue = document.getElementById("keeperDialogue");
const dialogueText = document.getElementById("dialogueText");
const nextDialogue = document.getElementById("nextDialogue");

const dialogueChoices = document.getElementById("dialogueChoices");
const startQuiz = document.getElementById("startQuiz");
const startGame = document.getElementById("startGame");
const exploreGarden = document.getElementById("exploreGarden");

// Quiz elements

const quizArea = document.getElementById("quizArea");
const quizAnswer = document.getElementById("quizAnswer");
const submitAnswer = document.getElementById("submitAnswer");
const quizFeedback = document.getElementById("quizFeedback");
const questionProgress = document.getElementById("questionProgress");

// Tic-tac-toe

const gameArea = document.getElementById("gameArea");
const gameCells = document.querySelectorAll(".game-cell");
const gameStatus = document.getElementById("gameStatus");
const restartGame = document.getElementById("restartGame");
const leaveGame = document.getElementById("leaveGame");
const gameBoard = document.getElementById("gameBoard");

// Babis

const babis = document.getElementById("babis");
const babisSprite = document.getElementById("babisSprite");


// ========================================
// 2. KEEPER'S CONVERSATION
// ========================================

const conversation = [
    "Wait a minute... I've seen that face before.",
    "Ah! YOU'RE the one she won't stop talking about.",
    "She's been building something special for you behind that gate.",
    "But I can't just let anyone through, you know.",
    "Λοιπόν, yia va δούμε… You'll have to prove you're really him"
];

const conversationExpressions = [
    "suspicious",
    "pleased",
    "affectionate",
    "idle",
    "suspicious"
];

let dialogueIndex = 0;


// ========================================
// 3. GARDEN INTERACTIONS
// ========================================

// Gate interaction

gate.addEventListener("click", function () {

    if (gateUnlocked) {

         document.body.classList.add("leaving");

setTimeout(() => {
    window.location.href = "infinity.html";
}, 1500);
        return;
    }

    meetKeeper(
        "Ela re malaka! Where do you think you're going?! Did I give you the key?",
        "suspicious"
    );

});

// Treasure chest interaction

treasure.addEventListener("click", function () {

    meetKeeper(
        "OPA OPA OPA! Ti κάνεις εκεί, ρε; Five minutes in my garden and already you're touching my things!",
        "angry"
    );

});


// ========================================
// 4. CONTINUE THE CONVERSATION
// ========================================

nextDialogue.addEventListener("click", function () {

    if (gateUnlocked) {

        keeperDialogue.classList.remove("visible");

        setBabisExpression("idle");

        return;
    }

    if (dialogueIndex < conversation.length) {

        dialogueText.textContent =
            conversation[dialogueIndex];

        setBabisExpression(
            conversationExpressions[dialogueIndex]
        );

        dialogueIndex++;

    } else {

        keeperDiscovered = true;

        localStorage.setItem("keeperDiscovered", "true");

        showChoices(
            "Λοιπόν, τι θα κάνουμε; My coffee isn't going to drink itself."
        );

    }

});


// ========================================
// 5. EXPLORE THE GARDEN
// ========================================

exploreGarden.addEventListener("click", function () {

    keeperDialogue.classList.remove("visible");

    setBabisExpression("idle");

});


// ========================================
// 6. KEEPER'S VERIFICATION QUESTIONS
// ========================================

const questions = [
    {
        question: "Λοιπόν, first question. What's your favourite flower together?",
        answer: "hibiscus",
        reaction: "Ah, that was easy. Lets make it more interesting!"
    },
    {
        question: "πες μου… What's the name of that coffee shop you two are going to open?",
        answer: "litaki",
        reaction: "Άντε μπράβο! One freddo espresso for Babis, on the house. Remember that."
    },
    {
        question: "Πρόσεχε τώρα… This is the important one. Instead of forever, what do you two say?",
        answer: "till infinity and beyond",
        reaction: "Ah... so it really is you."
    }
];

let questionIndex = 0;

let answerCorrect = false;

let gateUnlocked =
    localStorage.getItem("gardenGateUnlocked") === "true";

let keeperDiscovered =
    localStorage.getItem("keeperDiscovered") === "true";


// ========================================
// 7. DISPLAY THE CURRENT QUESTION
// ========================================

function showQuestion() {

    answerCorrect = false;

    setBabisExpression("suspicious");

    dialogueText.textContent =
        questions[questionIndex].question;

    questionProgress.textContent =
        "Question " + (questionIndex + 1) + " of " + questions.length;

    quizAnswer.value = "";

    quizAnswer.disabled = false;

    quizFeedback.textContent = "";

    quizFeedback.style.color = "";

    submitAnswer.textContent = "Submit";

}


// ========================================
// 8. START THE QUIZ
// ========================================

startQuiz.addEventListener("click", function () {

    questionIndex = 0;

    dialogueChoices.classList.remove("visible");

    quizArea.classList.add("visible");

    showQuestion();

});


// ========================================
// 9. VALIDATE THE PLAYER'S ANSWER
// ========================================

submitAnswer.addEventListener("click", function () {

    // Move forward if the answer was already correct

    if (answerCorrect) {

        questionIndex++;

        if (questionIndex < questions.length) {

            showQuestion();

        } else {

            unlockGate();

        }

        return;
    }

    // Clean up the player's answer

    const playerAnswer = quizAnswer.value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const correctAnswer = questions[questionIndex].answer;

    // Check the answer

    if (playerAnswer === correctAnswer) {

        answerCorrect = true;

        setBabisExpression("pleased");

        quizFeedback.textContent =
            questions[questionIndex].reaction;

        quizFeedback.style.color = "#367453";

        quizAnswer.disabled = true;

        submitAnswer.textContent = "Continue →";

    } else {

        setBabisExpression("suspicious");

        quizFeedback.textContent =
            "Έλα τώρα, ρε φίλε. Think a little. Even I know the answer!";

        quizFeedback.style.color = "#a34b4b";

    }

});


// ========================================
// 10. UNLOCK THE GATE
// ========================================

function unlockGate() {

    gateUnlocked = true;

    localStorage.setItem("gardenGateUnlocked", "true");

    quizArea.classList.remove("visible");

    setBabisExpression("affectionate");

    dialogueText.textContent =
        "Λοιπόν, αγόρι μου… I've watched her plant every flower, prepare every little surprise and worry about whether you'd like it. " +
        "She's put a little piece of herself into this garden. I hope you see that. " +
        "Between us, she really loves you, you know. " +
        "Na την προσέχεις, ε; Άντε, πήγαινε. She's left one more thing for you.";

    nextDialogue.textContent = "Thank you, Babis :)";

    nextDialogue.style.display = "";

    gate.classList.add("unlocked");

}


// ========================================
// 11. TIC-TAC-TOE GAME STATE
// ========================================

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "🌺";

let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let keeperTimer;


// ========================================
// 12. START THE MINI-GAME
// ========================================

function openGame() {

    showBabis();

    dialogueChoices.classList.remove("visible");

    quizArea.classList.remove("visible");

    nextDialogue.style.display = "none";

    keeperDialogue.classList.add("visible");

    gameArea.classList.add("visible");

    dialogueText.textContent =
        "A μάλιστα! You want to challenge me? Sit down, champion. Let me teach you a few things";

    resetGame();

}

startGame.addEventListener("click", openGame);

gameBoard.addEventListener("click", openGame);


// ========================================
// 13. RESET THE GAME
// ========================================

function resetGame() {

    setBabisExpression("pleased");

    dialogueText.textContent =
        "A μάλιστα! You want to challenge me? Έλα, κάτσε. Let me teach you a few things";

    clearTimeout(keeperTimer);

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "🌺";

    gameActive = true;

    gameStatus.textContent = "Your turn!";

    gameCells.forEach(function (cell) {

        cell.textContent = "";

    });

}

const rematchDialogue = [
    "Πάλι; You really don't know when to quit, do you?",

    "Άντε, άλλη μία. But this is the last one!",

    "Best of five. I never said best of three.",

    "Ρε φίλε, at this rate you'll have to start paying rent.",

    "Παναγία μου! Let me at least finish my coffee.",

    "Καλά, καλά. This time I'm actually concentrating."
];

restartGame.addEventListener("click", function () {

    resetGame();

    const randomIndex = Math.floor(
        Math.random() * rematchDialogue.length
    );

    dialogueText.textContent = rematchDialogue[randomIndex];

});


// ========================================
// 14. LEAVE THE GAME
// ========================================

leaveGame.addEventListener("click", function () {

    clearTimeout(keeperTimer);

    gameActive = false;

    gameArea.classList.remove("visible");

    keeperDialogue.classList.remove("visible");

    setBabisExpression("idle");

});


// ========================================
// 15. PLAYER MOVES
// ========================================

gameCells.forEach(function (cell) {

    cell.addEventListener("click", function () {

        const index = Number(cell.dataset.index);

        if (
            board[index] !== "" ||
            !gameActive ||
            currentPlayer !== "🌺"
        ) {

            return;
        }

        board[index] = "🌺";

        cell.textContent = "🌺";

        if (checkGameResult()) {

            return;
        }

        currentPlayer = "🍃";

        setBabisExpression("thinking");

        gameStatus.textContent = "Μισό, ρε φίλε… Don't rush me. I'm thinking.";

        keeperTimer = setTimeout(keeperMove, 700);

    });

});


// ========================================
// 16. CHECK FOR A WINNER
// ========================================

function checkWinner(player, currentBoard = board) {

    return winningCombinations.some(function (combination) {

        return combination.every(function (index) {

            return currentBoard[index] === player;

        });

    });

}


// ========================================
// 17. CHECK THE GAME RESULT
// ========================================

function checkGameResult() {

    if (checkWinner("🌺")) {

        gameActive = false;

        gameStatus.textContent = "You won!";

        setBabisExpression("defeated");

        dialogueText.textContent =
            "Άσε μας, ρε! I wasn't concentrating. The pond was making noise. Again!";

        return true;
    }

    if (checkWinner("🍃")) {

        gameActive = false;

        gameStatus.textContent = "The Keeper wins!";

        setBabisExpression("victorious");

        dialogueText.textContent =
            "ΕΤΣΙ! Πάμε! What did I tell you? Thirty years of experience, my friend. Thirty years!";

        return true;
    }

    if (board.every(function (cell) {

        return cell !== "";

    })) {

        gameActive = false;

        gameStatus.textContent = "It's a draw!";

        setBabisExpression("suspicious");

        dialogueText.textContent =
            "Καλά… I'll give you that one. Don't get too excited, though.";

        return true;
    }

    return false;

}


// ========================================
// 18. PREDICT A WINNING MOVE
// ========================================

function findWinningMove(player) {

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            const testBoard = [...board];

            testBoard[i] = player;

            if (checkWinner(player, testBoard)) {

                return i;

            }

        }

    }

    return -1;

}


// ========================================
// 19. THE KEEPER'S TURN
// ========================================

function keeperMove() {

    if (!gameActive) {

        return;
    }

    // Try to win

    let move = findWinningMove("🍃");

    // Block the player

    if (move === -1) {

        move = findWinningMove("🌺");

    }

    // Take the centre

    if (move === -1 && board[4] === "") {

        move = 4;

    }

    // Otherwise, choose a random empty square

    if (move === -1) {

        const emptyCells = [];

        board.forEach(function (cell, index) {

            if (cell === "") {

                emptyCells.push(index);

            }

        });

        if (emptyCells.length === 0) {

            return;
        }

        move = emptyCells[
            Math.floor(Math.random() * emptyCells.length)
        ];

    }

    // Make the move

    board[move] = "🍃";

    gameCells[move].textContent = "🍃";

    if (!checkGameResult()) {

        setBabisExpression("idle");

        currentPlayer = "🌺";

        gameStatus.textContent = "Άντε, σειρά sou!";

    }

}


// ========================================
// 20. KEEPER MEMORY AND DIALOGUE
// ========================================

function prepareDialogue() {

    showBabis();

    clearTimeout(keeperTimer);

    gameActive = false;

    dialogueIndex = 0;

    gameArea.classList.remove("visible");

    quizArea.classList.remove("visible");

    dialogueChoices.classList.remove("visible");

    nextDialogue.textContent = "Continue";

    nextDialogue.style.display = "";

    keeperDialogue.classList.add("visible");

}

function showChoices(message) {

    setBabisExpression("idle");

    dialogueText.textContent = message;

    nextDialogue.style.display = "none";

    dialogueChoices.classList.add("visible");

    startQuiz.style.display = gateUnlocked ? "none" : "";

}

function meetKeeper(openingLine, expression = "idle") {

    prepareDialogue();

    if (gateUnlocked) {

        showChoices(
            "Καλώς τον! Come in, come in. Make yourself at home. Not too much at home, though. That's still my treasure chest."
        );

    } else if (keeperDiscovered) {

        showChoices(
            "Πάλι εδώ; Did you miss me, or are you finally ready to answer my questions?"
        );

    } else {

        dialogueText.textContent = openingLine;

    }

    setBabisExpression(expression);

}

// Restore saved garden progress

if (gateUnlocked) {

    gate.classList.add("unlocked");

}

function resetGardenProgress() {

    localStorage.removeItem("keeperDiscovered");

    localStorage.removeItem("gardenGateUnlocked");

    window.location.reload();

}


// ========================================
// 21. GARDEN ANIMATION CANVAS
// ========================================

const canvas = document.getElementById("gardenCanvas");

const ctx = canvas.getContext("2d");

function resizeCanvas() {

    canvas.width = canvas.clientWidth;

    canvas.height = canvas.clientHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// ========================================
// 22. POND RIPPLES
// ========================================

const ripples = [];

function createRipple(x, y) {

    ripples.push({

        x: x,

        y: y,

        radius: 3,

        opacity: 0.6,

        speed: 0.3

    });

}

function drawRipples(delta) {

    for (let i = ripples.length - 1; i >= 0; i--) {

        const ripple = ripples[i];

        ctx.beginPath();

        ctx.ellipse(

            ripple.x * canvas.width,

            ripple.y * canvas.height,

            ripple.radius,

            ripple.radius * 0.35,

            0,

            0,

            Math.PI * 2

        );

        ctx.strokeStyle =
            `rgba(220, 245, 220, ${ripple.opacity})`;

        ctx.lineWidth = 1.2;

        ctx.stroke();

        ripple.radius += ripple.speed * delta;

        ripple.opacity -= 0.004 * delta;

        if (ripple.opacity <= 0) {

            ripples.splice(i, 1);

        }

    }

}


// ========================================
// 23. GARDEN ANIMATION LOOP
// ========================================

let lastFrame = 0;

let rippleClock = 0;

let leafClock = 0;

function animateGarden(timestamp) {

    const delta = lastFrame
        ? Math.min((timestamp - lastFrame) / 16.67, 3)
        : 1;

    lastFrame = timestamp;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // POND ANIMATION

    rippleClock += delta;

    if (rippleClock >= 100) {

        createRipple(
            0.13 + Math.random() * 0.17,
            0.69 + Math.random() * 0.06
        );

        rippleClock = 0;

    }

    drawRipples(delta);

    // WILLOW LEAF ANIMATION

    leafClock += delta;

    if (leafClock >= 140 && leaves.length < 15) {

        createLeaf();

        leafClock = 0;

    }

    updateLeaves(delta);

    // CONTINUE ANIMATION

    requestAnimationFrame(animateGarden);

}

requestAnimationFrame(animateGarden);

const pond = document.getElementById("pond");

pond.addEventListener("click", function (event) {

    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;

    const y = (event.clientY - rect.top) / rect.height;

    createRipple(x, y);

});


// ========================================
// 24. FALLING WILLOW LEAVES
// ========================================

const leaves = [];

const leafColors = [
    "#a8b97c",
    "#789b59",
    "#c0c48a",
    "#5f8c56"
];

function createLeaf() {

    leaves.push({

        x: 0.05 + Math.random() * 0.28,

        y: 0.12 + Math.random() * 0.18,

        size: 4 + Math.random() * 5,

        speed: 0.25 + Math.random() * 0.4,

        phase: Math.random() * Math.PI * 2,

        sway: 8 + Math.random() * 15,

        rotation: Math.random() * Math.PI * 2,

        rotationSpeed: 0.005 + Math.random() * 0.015,

        opacity: 0.85,

        color: leafColors[
            Math.floor(Math.random() * leafColors.length)
        ]

    });

}

function drawLeaf(leaf) {

    ctx.save();

    const x =
        leaf.x * canvas.width +
        Math.sin(leaf.phase) * leaf.sway;

    const y = leaf.y * canvas.height;

    ctx.translate(x, y);

    ctx.rotate(leaf.rotation);

    ctx.globalAlpha = leaf.opacity;

    // Draw the leaf shape

    ctx.beginPath();

    ctx.moveTo(0, -leaf.size);

    ctx.quadraticCurveTo(
        leaf.size * 0.45, 0,
        0, leaf.size
    );

    ctx.quadraticCurveTo(
        -leaf.size * 0.45, 0,
        0, -leaf.size
    );

    ctx.closePath();

    ctx.fillStyle = leaf.color;

    ctx.fill();

    // Draw the central vein

    ctx.beginPath();

    ctx.moveTo(0, -leaf.size * 0.8);

    ctx.lineTo(0, leaf.size * 0.8);

    ctx.strokeStyle = "rgba(230, 240, 190, 0.4)";

    ctx.lineWidth = 0.6;

    ctx.stroke();

    ctx.restore();

}

function updateLeaves(delta) {

    for (let i = leaves.length - 1; i >= 0; i--) {

        const leaf = leaves[i];

        // Falling motion

        leaf.y +=
            (leaf.speed * delta) / canvas.height;

        // Gentle breeze

        leaf.x +=
            (0.12 * delta) / canvas.width;

        // Side-to-side oscillation

        leaf.phase += 0.025 * delta;

        // Rotation

        leaf.rotation += leaf.rotationSpeed * delta;

        // Fade near the ground

        if (leaf.y > 0.65) {

            leaf.opacity -= 0.008 * delta;

        }

        // Remove invisible leaves

        if (leaf.opacity <= 0 || leaf.y > 1) {

            leaves.splice(i, 1);

            continue;

        }

        drawLeaf(leaf);

    }

}


// ========================================
// 25. BABIS HOPPER
// ========================================

function showBabis() {

    babis.classList.add("visible");

}


// ========================================
// 26. BABIS EXPRESSIONS
// ========================================

const babisExpressions = {

    idle: "babis-idle.png",

    angry: "babis-angry.png",

    suspicious: "babis-sus.png",

    pleased: "babis-pleased.png",

    thinking: "babis-sus.png",

    victorious: "babis-win.png",

    defeated: "babis-lost.png",

    affectionate: "babis-love.png"

};

// Preload Babis's expressions

Object.values(babisExpressions).forEach(filename => {

    const image = new Image();

    image.src = "assets/secret-garden/babis/" + filename;

});

// Change Babis's expression

function setBabisExpression(expression) {

    const filename = babisExpressions[expression];

    if (!filename) {

        return;

    }

    babisSprite.src =
        "assets/secret-garden/babis/" + filename;

    babis.dataset.expression = expression;

}

function centreSecretGarden() {

    const viewport = document.querySelector(
        ".secret-garden-viewport"
    );

    if (!viewport) return;

    if (window.matchMedia(
        "(max-width: 1024px) and (orientation: portrait)"
    ).matches) {

        viewport.scrollLeft =
            (viewport.scrollWidth - viewport.clientWidth) / 2;

    }
}

window.addEventListener("load", centreSecretGarden);

/* Submit quiz answers using Enter */

quizAnswer.addEventListener("keydown", function (event) {

    if (event.key === "Enter" && !event.isComposing && !event.repeat) {

        event.preventDefault();
        submitAnswer.click();

    }

});
/* Move keyboard focus to Continue after submitting */

submitAnswer.addEventListener("click", function () {

    if (quizAnswer.disabled) {
        submitAnswer.focus();
    }

});