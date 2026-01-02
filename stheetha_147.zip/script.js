// VARIABLES & DATA TYPES
let score = 0;
let currentQuestion = 0;
let timeLeft = 30;
let isGameActive = false;
let timer;

// ARRAY OF OBJECTS
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup"],
    answer: 0
  },
  {
    question: "Which language is used for styling?",
    options: ["HTML", "CSS", "JavaScript"],
    answer: 1
  },
  {
    question: "Which is used for logic?",
    options: ["CSS", "HTML", "JavaScript"],
    answer: 2
  }
];

// START GAME
function startGame() {
  score = 0;
  currentQuestion = 0;
  timeLeft = 30;
  isGameActive = true;

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  updateScore();
  loadQuestion();
  startTimer();
}

// LOAD QUESTION
function loadQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  // LOOP
  for (let i = 0; i < q.options.length; i++) {
    let btn = document.createElement("button");
    btn.innerText = q.options[i];
    btn.onclick = () => checkAnswer(i);
    optionsDiv.appendChild(btn);
  }
}

// CHECK ANSWER
function checkAnswer(selected) {
  if (!isGameActive) return;

  if (selected === questions[currentQuestion].answer) {
    score += 10; // OPERATORS
  }

  currentQuestion++;
  updateScore();
  loadQuestion();
}

// SCORE UPDATE
function updateScore() {
  document.getElementById("score").innerText = score;
}

// TIMER (WHILE / SETINTERVAL)
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// END GAME
function endGame() {
  isGameActive = false;
  clearInterval(timer);

  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("gameOverScreen").classList.remove("hidden");
  document.getElementById("finalScore").innerText = score;
}

// RESTART
function restartGame() {
  document.getElementById("gameOverScreen").classList.add("hidden");
  document.getElementById("startScreen").classList.remove("hidden");
}
