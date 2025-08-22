const allQuestions = {
    "history": [
        {
            question: "When did World War II end?",
            options: ["1942", "1945", "1950", "1939"],
            answer: "1945"
        },
        {
            question: "Who was the first Emperor of Rome?",
            options: ["Julius Caesar", "Nero", "Augustus", "Constantine"],
            answer: "Augustus"
        },
        {
            question: "In what year did the Titanic sink?",
            options: ["1912", "1905", "1918", "1923"],
            answer: "1912"
        },
        {
            question: "Who discovered America?",
            options: ["Vasco da Gama", "Ferdinand Magellan", "Christopher Columbus", "Marco Polo"],
            answer: "Christopher Columbus"
        },
        {
            question: "The French Revolution began in which year?",
            options: ["1776", "1789", "1804", "1815"],
            answer: "1789"
        },
        {
            question: "Which ancient civilization built the pyramids?",
            options: ["Roman", "Greek", "Egyptian", "Mayan"],
            answer: "Egyptian"
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
            answer: "George Washington"
        }
    ],
    "science": [
        {
            question: "What is the chemical symbol for Oxygen?",
            options: ["O", "Ox", "O2", "Oz"],
            answer: "O"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Jupiter", "Venus"],
            answer: "Mars"
        },
        {
            question: "What is the chemical symbol for water?",
            options: ["O2", "H2O", "CO2", "NaCl"],
            answer: "H2O"
        },
        {
            question: "What is the largest organ in the human body?",
            options: ["Heart", "Brain", "Skin", "Liver"],
            answer: "Skin"
        },
        {
            question: "What force keeps us on the ground?",
            options: ["Magnetism", "Friction", "Gravity", "Tension"],
            answer: "Gravity"
        },
        {
            question: "What is the boiling point of water in Celsius?",
            options: ["0°C", "50°C", "100°C", "212°C"],
            answer: "100°C"
        },
        {
            question: "Which gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            answer: "Carbon Dioxide"
        }
    ],
    "math": [
        {
            question: "What is 7 multiplied by 8?",
            options: ["49", "56", "64", "72"],
            answer: "56"
        },
        {
            question: "What is the square root of 81?",
            options: ["7", "8", "9", "10"],
            answer: "9"
        },
        {
            question: "If a triangle has angles 90 and 45 degrees, what is the third angle?",
            options: ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
            answer: "45 degrees"
        },
        {
            question: "What is the value of Pi (π) to two decimal places?",
            options: ["3.12", "3.14", "3.16", "3.18"],
            answer: "3.14"
        },
        {
            question: "What is 15% of 200?",
            options: ["15", "20", "30", "40"],
            answer: "30"
        },
        {
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            answer: "6"
        },
        {
            question: "What is the next number in the sequence: 2, 4, 6, 8, ...?",
            options: ["9", "10", "11", "12"],
            answer: "10"
        }
    ],
    "geography": [
        {
            question: "What is the capital of France?",
            options: ["Berlin", "Madrid", "Paris", "Rome"],
            answer: "Paris"
        },
        {
            question: "What is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: "Pacific Ocean"
        },
        {
            question: "Which country is home to the Amazon Rainforest?",
            options: ["Mexico", "Brazil", "Australia", "India"],
            answer: "Brazil"
        },
        {
            question: "What is the longest river in the world?",
            options: ["Nile", "Amazon", "Mississippi", "Yangtze"],
            answer: "Nile"
        },
        {
            question: "Which desert is the largest hot desert in the world?",
            options: ["Gobi Desert", "Kalahari Desert", "Sahara Desert", "Arabian Desert"],
            answer: "Sahara Desert"
        },
        {
            question: "What is the capital of Japan?",
            options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
            answer: "Tokyo"
        },
        {
            question: "Which continent is the largest by land area?",
            options: ["Africa", "Europe", "Asia", "North America"],
            answer: "Asia"
        }
    ],
    "general-knowledge": [
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
            answer: "Leonardo da Vinci"
        },
        {
            question: "What is the currency of Japan?",
            options: ["Yuan", "Won", "Yen", "Rupee"],
            answer: "Yen"
        },
        {
            question: "How many continents are there?",
            options: ["5", "6", "7", "8"],
            answer: "7"
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
            answer: "Blue Whale"
        },
        {
            question: "Which sport is known as the 'king of sports'?",
            options: ["Basketball", "Tennis", "Football (Soccer)", "Cricket"],
            answer: "Football (Soccer)"
        },
        {
            question: "What is the primary language spoken in Brazil?",
            options: ["Spanish", "English", "Portuguese", "French"],
            answer: "Portuguese"
        },
        {
            question: "What is the name of the galaxy our solar system is in?",
            options: ["Andromeda", "Triangulum", "Messier 81", "Milky Way"],
            answer: "Milky Way"
        }
    ]
};
const NUMBER_OF_QUESTIONS_PER_QUIZ = 5; 
let questions = []; 
let currentQuestionIndex = 0;
let score = 0;
const userAnswers = [];
let timer; 
let timerInterval; 
const TIME_PER_QUESTION = 15; 
const quizTitle = document.getElementById('quiz-title'); 
const categoryScreen = document.getElementById('category-screen'); 
const categoryButtonsContainer = document.querySelector('.category-buttons'); 
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const scoreDisplay = document.getElementById('score');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const finalScoreDisplay = document.getElementById('final-score');
const totalQuestionsDisplay = document.getElementById('total-questions');
const playAgainButton = document.getElementById('play-again-button');
const reviewAnswersButton = document.getElementById('review-answers-button');
const reviewScreen = document.getElementById('review-screen');
const reviewQuestionsContainer = document.getElementById('review-questions-container');
const backToResultsButton = document.getElementById('back-to-results-button');
const timerDisplay = document.getElementById('timer');
const messageBox = document.getElementById('message-box');
const messageText = document.getElementById('message-text');
const messageOkButton = document.getElementById('message-ok-button');

function showMessageBox(message) {
    messageText.textContent = message;
    messageBox.style.display = 'block';
}
messageOkButton.addEventListener('click', () => {
    messageBox.style.display = 'none';
});
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
}
function startTimer() {
    clearInterval(timerInterval);
    timer = TIME_PER_QUESTION; 
    timerDisplay.textContent = timer;
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;
        if (timer <= 0) {
            clearInterval(timerInterval)
            goToNextQuestion();
        }
    }, 1000); 
}
function stopTimer() {
    clearInterval(timerInterval);
}
function loadQuestion() {
    stopTimer(); 
    optionsContainer.innerHTML = ''; 
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;

     currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        
        if (userAnswers[currentQuestionIndex] === null) {
            button.addEventListener('click', () => selectOption(option, button));
        }
        optionsContainer.appendChild(button);
    });
     if (userAnswers[currentQuestionIndex] !== null) {
        Array.from(optionsContainer.children).forEach(button => {
            button.classList.add('disabled'); 
            if (button.textContent === userAnswers[currentQuestionIndex]) {
                button.classList.add('selected');
                if (userAnswers[currentQuestionIndex] === currentQuestion.answer) {
                    button.classList.add('correct');
                } else {
                    button.classList.add('incorrect');
                }
            }
            if (button.textContent === currentQuestion.answer && userAnswers[currentQuestionIndex] !== currentQuestion.answer) {
                button.classList.add('correct');
            }
        });
        timerDisplay.textContent = 'N/A'; 
    } else {
        
        startTimer();
    }
    updateNavigationButtons();
}
function selectOption(selectedOption, clickedButton) {  
    if (clickedButton.classList.contains('disabled')) {
        return;
    }
    stopTimer(); 
    Array.from(optionsContainer.children).forEach(button => {
        button.classList.add('disabled'); 
        button.classList.remove('selected', 'correct', 'incorrect'); 
    });
    userAnswers[currentQuestionIndex] = selectedOption;
    clickedButton.classList.add('selected');
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedOption === currentQuestion.answer) {
        clickedButton.classList.add('correct');
    } else {
        clickedButton.classList.add('incorrect');
        Array.from(optionsContainer.children).forEach(button => {
            if (button.textContent === currentQuestion.answer) {
                button.classList.add('correct');
            }
        });
    }
    updateNavigationButtons();
}
function updateNavigationButtons() {
    prevButton.disabled = currentQuestionIndex === 0;   
    nextButton.disabled = false; 
}
function goToNextQuestion() {
    stopTimer();    
    if (userAnswers[currentQuestionIndex] === null) {
    }
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {   
        calculateScore();
        showResultScreen();
    }
}
function goToPreviousQuestion() {
    stopTimer(); 
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}
function calculateScore() {
    score = 0; 
    questions.forEach((q, index) => {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });
    scoreDisplay.textContent = score; 
}
function showCategoryScreen() {
    stopTimer(); 
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    reviewScreen.classList.add('hidden');
    categoryScreen.classList.remove('hidden');
    quizTitle.classList.remove('hidden'); 
}
function showResultScreen() {
    stopTimer(); 
    quizScreen.classList.add('hidden');
    reviewScreen.classList.add('hidden'); 
    categoryScreen.classList.add('hidden'); 
    resultScreen.classList.remove('hidden');
    quizTitle.classList.remove('hidden'); 
    finalScoreDisplay.textContent = score;
    totalQuestionsDisplay.textContent = questions.length;
}
function showReviewScreen() {
    stopTimer(); 
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    categoryScreen.classList.add('hidden'); 
    reviewScreen.classList.remove('hidden');
    quizTitle.classList.remove('hidden'); 
    reviewQuestionsContainer.innerHTML = ''; 

    questions.forEach((q, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-question-item');
        const questionTitle = document.createElement('h3');
        questionTitle.textContent = `Question ${index + 1}: ${q.question}`;
        reviewItem.appendChild(questionTitle);

        q.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.textContent = option;
            optionDiv.classList.add('review-option');

             if (option === q.answer) {
                optionDiv.classList.add('correct-answer');
            }

             if (userAnswers[index] === option) {
                if (userAnswers[index] === q.answer) {
                    optionDiv.classList.add('user-correct');
                } else {
                    optionDiv.classList.add('user-incorrect');
                }
            }
            reviewItem.appendChild(optionDiv);
        });
        reviewQuestionsContainer.appendChild(reviewItem);
    });
}
function startNewQuiz(category) {
    
    let categoryQuestions = allQuestions[category] || allQuestions["general-knowledge"]; 
    shuffleArray(categoryQuestions);
    questions = categoryQuestions.slice(0, NUMBER_OF_QUESTIONS_PER_QUIZ);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.length = questions.length; 
    userAnswers.fill(null); 
    scoreDisplay.textContent = score;
    categoryScreen.classList.add('hidden'); 
    resultScreen.classList.add('hidden');
    reviewScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden'); 
    quizTitle.classList.remove('hidden'); 
    loadQuestion(); 
}
nextButton.addEventListener('click', goToNextQuestion);
prevButton.addEventListener('click', goToPreviousQuestion);
playAgainButton.addEventListener('click', showCategoryScreen); 
reviewAnswersButton.addEventListener('click', showReviewScreen);
backToResultsButton.addEventListener('click', showResultScreen);
categoryButtonsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('category-button')) {
        const selectedCategory = event.target.dataset.category;
        startNewQuiz(selectedCategory);
    }
});
window.onload = showCategoryScreen;
