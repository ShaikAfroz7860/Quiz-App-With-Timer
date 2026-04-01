let questions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
if (startBtn) startBtn.addEventListener("click", startQuiz);
if (restartBtn) restartBtn.addEventListener("click", restartQuiz);

function fetchQuestions() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = [
                {
                    q: "What is 2 + 2?",
                    options: ["3", "4", "5"],
                    answer: "4"
                },
                {
                    q: "Capital of India?",
                    options: ["Delhi", "Mumbai", "Chennai"],
                    answer: "Delhi"
                },
                {
                    q: "JS stands for?",
                    options: ["JavaSource", "JavaScript", "JustScript"],
                    answer: "JavaScript"
                },
                {
                    q: "Who is your manager?",
                    options: ["Naresh", "Rachit", "Abhishek"],
                    answer: "Rachit"
                },
            ];
            if (data.length > 0) {
                resolve(data);
            } else {
                reject("No questions found");
            }
        }, 1000);
    });
}

async function startQuiz() {
    try {
        questions = await fetchQuestions();
        document.getElementById("start-screen").classList.add("hidden");
        document.getElementById("quiz-box").classList.remove("hidden");
        loadQuestion();
    } catch (err) {
        alert(err);
    }
}

function loadQuestion() {
    resetTimer();
    if (currentIndex >= questions.length) {
        endQuiz();
        return;
    }
    
    const q = questions[currentIndex];
    document.getElementById("question").innerText = q.q;
    
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    
    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.addEventListener("click", () => checkAnswer(option));
        optionsDiv.appendChild(btn);
    });
    startTimer();
}

function checkAnswer(selected) {
    clearInterval(timer);
    if (selected === questions[currentIndex].answer) {
        score++;
    }
    currentIndex++;
    loadQuestion();
}

function startTimer() {
timeLeft = 10;
document.getElementById("timer").innerText = "Time: " + timeLeft;
timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time: " + timeLeft;

    if (timeLeft === 0) {
        clearInterval(timer);
        document.getElementById("timer").innerText = "Time's Up!";
        setTimeout(() => {
            currentIndex++;
            loadQuestion();
        }, 1000);
    }
}, 1000);
}
function resetTimer() {
    clearInterval(timer);
}

function endQuiz() {
    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");
    document.getElementById("score").innerText = 
        "Your Score: " + score + "/" + questions.length;
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    document.getElementById("result-box").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
}