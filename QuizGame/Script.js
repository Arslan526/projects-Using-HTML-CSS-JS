// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// quiz start vars

let currentQuestionIndex =0;
let score =0
let answersDisabled =  false;

totalQuestionsSpan.textContent =  quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listenrs
startButton.addEventListener("click" , startQuiz);
restartButton.addEventListener("click" , restartQuiz);

function startQuiz(){
    currentQuestionIndex  =0;
    score = 0;
    screen.textContent =0;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuection();
}

function showQuection(){
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
    

}

function selectAnswer(event){
    if(answersDisabled) return;

    const selectbtn = event.target;
    const isCorrect = selectbtn.dataset.correct === "true";

    Array.from(answersContainer.children).forEach((button) => {
      if(button.dataset.correct === "true"){
        button.classList.add("correct");
      }
      else if(button ===  selectbtn){
        button.classList.add("incorrect");
      }
    });
    
    if(isCorrect){
      score++;
      scoreSpan.textContent = score;
    }
    setTimeout(() =>{
      currentQuestionIndex++;
      if(currentQuestionIndex < quizQuestions.length){
        showQuection();
      }
      else{
        showResult();
      }
    } , 1000);

    function showResult(){
      quizScreen.classList.remove("active");
      resultScreen.classList.add("active");
      const precetage =  (score / quizQuestions.length);
      if(precetage === 1000){
        resultMessage.textContent = "Perfect! your a Geniuse";
      }
      else if(precetage >= 90){
        resultMessage.textContent = "Great Gob! and Genious Boys"
      }
      else if(precetage >= 80){
        resultMessage.textContent = "Good effort";
      }
      else if(precetage >= 60){
        resultMessage.textContent = "Your  pass";
      }
      else if(precetage >=  40){
        resultMessage.textContent = "Your Failed in Quize"
      }
    }
    function restartQuiz(){
      resultScreen.classList.remove("active");
      startQuiz();
    }
}
