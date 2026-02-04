const questions = [
  {
    question: "What is the next number in 2, 4, 6, ?",
    options: ["8", "10", "12", "7"],
    answer: "8"
  },
  {
    question: "Which is a prime number?",
    options: ["9", "11", "15", "21"],
    answer: "11"
  },
  {
    question: "What is 5 * 6?",
    options: ["30", "60", "25", "36"],
    answer: "30"
  },
  {
    question: "What is the square root of 81?",
    options: ["8", "9", "7", "6"],
    answer: "9"
  }
];

let currentQuestion = 0;
let selectedOption = null;
let score = 0;
let timer;
let timeLeft = 20;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const submitBtn = document.getElementById("submit-btn");
const timeDisplay = document.getElementById("time-left");
const house = document.getElementById("house");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 20;
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) handleSubmit();
  }, 1000);

  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option-btn";
    btn.onclick = () => {
      document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = opt;
      submitBtn.disabled = false;
    };
    optionsContainer.appendChild(btn);
  });
}

function updateTimer() {
  timeDisplay.textContent = timeLeft;
}

function handleSubmit() {
  clearInterval(timer);
  const q = questions[currentQuestion];
  if (selectedOption === q.answer) {
    score++;
    document.getElementById(`bulb-${score}`).classList.add("on");
  }

  currentQuestion++;
  selectedOption = null;
  submitBtn.disabled = true;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    checkCompletion();
  }
}

function checkCompletion() {
  if (score >= 4) {
    document.getElementById("level-complete").classList.remove("hidden");
    house.style.visibility = "visible";
  } else {
    alert("Try Again! Not enough bulbs.");
    location.reload();
  }
}

submitBtn.addEventListener("click", handleSubmit);

// Start the game
loadQuestion();
