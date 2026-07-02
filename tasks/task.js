const questions = [
    {
        question: "Which language is used to style web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Java", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            { text: "int", correct: false },
            { text: "String", correct: false },
            { text: "let", correct: true },
            { text: "float", correct: false }
        ]
    },
    {
        question: "Which company developed JavaScript?",
        answers: [
            { text: "Google", correct: false },
            { text: "Netscape", correct: true },
            { text: "Microsoft", correct: false },
            { text: "Oracle", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used for JavaScript?",
        answers: [
            { text: "<style>", correct: false },
            { text: "<script>", correct: true },
            { text: "<js>", correct: false },
            { text: "<javascript>", correct: false }
        ]
    },
    {
        question: "Which method is used to fetch API data?",
        answers: [
            { text: "getData()", correct: false },
            { text: "fetch()", correct: true },
            { text: "request()", correct: false },
            { text: "receive()", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion() {

    answerButtons.innerHTML = "";

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });

}

function selectAnswer(e) {

    const selectedButton = e.target;

    const correct = selectedButton.dataset.correct === "true";

    if (correct) {
        score++;
        selectedButton.style.background = "green";
        selectedButton.style.color = "white";
    } else {
        selectedButton.style.background = "red";
        selectedButton.style.color = "white";
    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.style.background = "green";
            button.style.color = "white";
        }

        button.disabled = true;

    });

    nextButton.style.display = "block";

}

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

        nextButton.style.display = "none";

    } else {

        questionElement.innerHTML = "🎉 Quiz Completed!";

        answerButtons.innerHTML = "";

        scoreElement.innerHTML =
            `Your Score: ${score} / ${questions.length}`;

        nextButton.style.display = "none";

    }

});

startQuiz();

const fetchButton = document.getElementById("fetch-btn");

fetchButton.addEventListener("click", fetchUser);

function fetchUser() {

    fetch("https://randomuser.me/api/")

        .then(response => response.json())

        .then(data => {

            const user = data.results[0];

            document.getElementById("user-image").src =
                user.picture.large;

            document.getElementById("user-name").innerHTML =
                `${user.name.first} ${user.name.last}`;

            document.getElementById("user-email").innerHTML =
                user.email;

        })

        .catch(() => {

            document.getElementById("user-name").innerHTML =
                "Failed to load user.";

            document.getElementById("user-email").innerHTML = "";

        });

}

fetchUser();