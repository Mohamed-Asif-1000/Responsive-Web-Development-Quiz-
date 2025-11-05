// -------------------- LOGIN --------------------
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("pswd").value.trim();
    let loginMessage = document.getElementById("login-message");

    if (username === "" && password === "") {
        loginMessage.className = 'error';
        loginMessage.textContent = "Username and Password Cannot be empty";
        return false;
    } else if (username.toLowerCase() !== "asif") {
        loginMessage.className = 'error';
        loginMessage.textContent = "Please login using a valid username";
        return false;
    } else if (password !== "123456789") {
        loginMessage.className = 'error';
        loginMessage.textContent = "Please login using a valid password";
        return false;
    } else {
        loginMessage.className = 'success';
        loginMessage.textContent = "Login Successful!";
        document.querySelector(".card-1").style.display = "none";
        document.getElementById("card").style.display = "block";
        return false;
    }
}

// -------------------- QUIZ --------------------
const questions = [
    { question: "What does CSS Stand For?", a: "Cascading Style Sheet", b: "Cascading Stored Sheet", c: "Computer Style Sheet", d: "Computer Stored Sheet", correct: "a" },
    { question: "Which Javascript Method is Used to Select an Element By its ID?", a: "getElementByName", b: "getElementById", c: "getElementByGetId", d: "getElementByQuery", correct: "b" },
    { question: "Which of the following is a front-end framework?", a: "Node.js", b: "Django", c: "React", d: "MongoDB", correct: "c" },
    { question: "Which attribute in HTML is used to provide alternative text for an image?", a: "caption", b: "src", c: "img", d: "alt", correct: "d" },
    { question: "Which HTML element is used to display the largest heading?", a: "<h6>", b: "<header>", c: "<h1>", d: "<head>", correct: "c" }
];

let form = document.getElementById('quiz-form');
let currentScore = 0;
let currentQuizIndex = 0;
let questionEl = document.getElementById("question");
let optionA = document.getElementById("option-a");
let optionB = document.getElementById("option-b");
let optionC = document.getElementById("option-c");
let optionD = document.getElementById("option-d");
let answers = document.querySelectorAll('.answer');
let resultEl = document.getElementById("result");

function loadQuiz() {
    resetAnswers();
    resultEl.innerHTML = ''; // clear previous result if any
    const currentQuizData = questions[currentQuizIndex];
    questionEl.innerText = `Q${currentQuizIndex + 1}: ${currentQuizData.question}`;
    optionA.innerText = currentQuizData.a;
    optionB.innerText = currentQuizData.b;
    optionC.innerText = currentQuizData.c;
    optionD.innerText = currentQuizData.d;
}

function resetAnswers() {
    answers.forEach(ans => ans.checked = false);
}

function getSelectedAnswer() {
    const ans = [...answers].find(a => a.checked);
    return ans ? ans.value : undefined;
}

// -------------------- Form Submission --------------------
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const answer = getSelectedAnswer();

    if (!answer) {
        alert("Please select an answer!");
        return;
    }

    if (answer === questions[currentQuizIndex].correct) currentScore++;

    currentQuizIndex++;

    if (currentQuizIndex < questions.length) {
        loadQuiz();
    } else {
        showFinalResult();
    }
});

// -------------------- Final Result --------------------
function showFinalResult() {
    let message = '';
    let className = '';

    if (currentScore === questions.length) {
        message = "Excellent! You won!";
        className = 'excellent';
    } else if (currentScore >= questions.length / 2) {
        message = "Good job! You passed!";
        className = 'good';
    } else {
        message = "Keep practicing! You lost this attempt.";
        className = 'try-again';
    }

    // Replace quiz content with result
    document.getElementById('quiz-form').style.display = 'none';
    resultEl.className = `result ${className}`;
    resultEl.innerHTML = `
        <p>${message}</p>
        <p>Your Score: ${currentScore}/${questions.length}</p>
        <button onclick="retryQuiz()" id="retry">Retry</button>
    `;
}

function retryQuiz() {
    // Reset everything
    currentScore = 0;
    currentQuizIndex = 0;
    document.getElementById('quiz-form').style.display = 'block';
    resultEl.innerHTML = '';
    document.getElementById("card").style.display = "none";
    document.querySelector(".card-1").style.display = "block";
    document.getElementById("login-message").textContent = "";
    document.getElementById("username").value = "";
    document.getElementById("pswd").value = "";
}

// -------------------- Initialize Quiz --------------------
loadQuiz();
