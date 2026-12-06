// One Piece quiz and fan survey interactions.
const quizQuestions = [
    { question: "Who is the captain of the Straw Hat Pirates?", answer: "luffy" },
    { question: "Who wants to become the world's greatest swordsman?", answer: "zoro" },
    { question: "Who is the navigator of the Straw Hat Pirates?", answer: "nami" }
];

const questionBox = document.querySelector("#quiz-question");
if (questionBox) {
    const answerInput = document.querySelector("#quiz-answer");
    const checkButton = document.querySelector("#quiz-check");
    const nextButton = document.querySelector("#quiz-next");
    const feedback = document.querySelector("#quiz-feedback");
    const scoreDisplay = document.querySelector("#quiz-score");
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        if (currentQuestion >= quizQuestions.length) {
            questionBox.textContent = "Quiz complete!";
            answerInput.disabled = true;
            checkButton.disabled = true;
            nextButton.disabled = true;
            feedback.textContent = `You finished the quiz. Final score: ${score} out of ${quizQuestions.length}.`;
            return;
        }
        questionBox.textContent = quizQuestions[currentQuestion].question;
        answerInput.value = "";
        answerInput.disabled = false;
        checkButton.disabled = false;
        feedback.textContent = "";
        answered = false;
    }

    function checkAnswer() {
        if (answered) {
            feedback.textContent = "Choose Next Question to continue.";
            return;
        }
        const userAnswer = answerInput.value.trim().toLowerCase();
        if (!userAnswer) {
            feedback.textContent = "Enter an answer before checking.";
            answerInput.focus();
            return;
        }
        const correctAnswer = quizQuestions[currentQuestion].answer;
        if (userAnswer === correctAnswer) {
            score += 1;
            feedback.textContent = "Correct! Good job.";
        } else {
            feedback.textContent = `Not quite. The correct answer is ${correctAnswer}.`;
        }
        answered = true;
        answerInput.disabled = true;
        checkButton.disabled = true;
        scoreDisplay.textContent = `Score: ${score} / ${currentQuestion + 1}`;
    }

    function nextQuestion() {
        if (!answered) {
            feedback.textContent = "Please answer this question first.";
            return;
        }
        currentQuestion += 1;
        showQuestion();
    }

    checkButton.addEventListener("click", checkAnswer);
    nextButton.addEventListener("click", nextQuestion);
    answerInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") checkAnswer();
    });
    showQuestion();
}

const surveyForm = document.querySelector("#fan-survey");
if (surveyForm) {
    const formFeedback = document.querySelector("#form-feedback");
    surveyForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!surveyForm.checkValidity()) {
            surveyForm.reportValidity();
            formFeedback.textContent = "Please check the highlighted fields and try again.";
            return;
        }
        const visitorName = surveyForm.elements.name.value.trim();
        surveyForm.reset();
        formFeedback.textContent = `Thank you, ${visitorName}. Your entries passed the form checks. This demonstration does not send or store your information.`;
    });
    surveyForm.addEventListener("reset", () => {
        formFeedback.textContent = "";
    });
}

const characterSelect = document.querySelector("#character");
const otherCharacterField = document.querySelector("#other-character-field");
const otherCharacterInput = document.querySelector("#other-character");

if (characterSelect) {
    characterSelect.addEventListener("change", function () {
        if (characterSelect.value === "Other") {
            otherCharacterField.hidden = false;
            otherCharacterInput.required = true;
        } else {
            otherCharacterField.hidden = true;
            otherCharacterInput.required = false;
            otherCharacterInput.value = "";
        }
    });
}

if (surveyForm) {
    surveyForm.addEventListener("reset", function () {
        otherCharacterField.hidden = true;
        otherCharacterInput.required = false;
        otherCharacterInput.value = "";

        otherGroupField.hidden = true;
        otherGroupInput.required = false;
        otherGroupInput.value = "";
    });
}