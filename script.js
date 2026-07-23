const questions = [

{
    type: "image",
    question: "Paper and cardboard waste should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"blue"
},

{
    type: "image",
    question: "Fruit and vegetable peels should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"green"
},

{
    type: "image",
    question: "Used batteries should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"red"
},

{
    type: "image",
    question: "Plastic bottles and plastic containers should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"yellow"
},

{
    type: "image",
    question: "Broken glass bottles and glass jars should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"blue"
},

{
    type: "image",
    question: "Expired medicines and medical waste should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"red"
},

{
    type: "image",
    question: "Leftover cooked food and food scraps should be disposed of in which bin?",
    bins: [
        { color:"green", image:"green-bin.png" },
        { color:"blue", image:"blue-bin.png" },
        { color:"yellow", image:"yellow-bin.png" },
        { color:"red", image:"red-bin.png" }
    ],
    answer:"green"
},

{
    type: "mcq",

    question:
    "A school produces 480 kg of waste every week. If 35% of the waste is recyclable and an improved segregation system increases recycling efficiency by 20 percentage points (from 35% to 55%), how many additional kilograms of waste will now be recycled each week?",

    options: [
        "48 kg",
        "72 kg",
        "96 kg",
        "120 kg"
    ],

    answer: 2
},

{
    type: "mcq",

    question:
    "A school wants to improve its waste segregation system using Computational Thinking. Which approach best demonstrates Algorithm Design?",

    options: [
        "Observing that most waste is plastic.",
        "Grouping waste into recyclable and biodegradable categories.",
        "Designing a step-by-step procedure for students to sort, verify, and record waste before disposal.",
        "Ignoring uncommon waste items to simplify the process."
    ],

    answer: 2
},

{
    type: "mcq",

    question:
    "A student notices that recyclable waste has been mixed with food waste in the blue bin. What is the most ethical and sustainable action?",

    options: [
        "Leave it because the cleaners will sort it later.",
        "Move the contaminated waste into another bin without informing anyone.",
        "Report the issue, educate peers on proper segregation, and help correct the mistake.",
        "Dispose of the entire contents in the general waste bin."
    ],

    answer: 2
}

];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");

const questionText = document.getElementById("questionText");
const questionImage = document.getElementById("questionImage");

const optionsDiv = document.getElementById("options");

const scoreText = document.getElementById("score");

const progressFill = document.getElementById("progressFill");

const questionNumber = document.getElementById("questionNumber");

startBtn.addEventListener("click",()=>{

startScreen.classList.add("hide");

quizScreen.classList.remove("hide");

loadQuestion();

});

function loadQuestion(){

    selectedOption = null;

    const q = questions[currentQuestion];

    questionText.textContent = q.question;

    questionNumber.textContent =
    `Question ${currentQuestion+1}`;

    progressFill.style.width =
    `${((currentQuestion+1)/questions.length)*100}%`;

    optionsDiv.innerHTML = "";

    if(q.type==="image"){

        document.querySelector(".image-area").style.display = "none";

        q.bins.forEach((bin)=>{

    const card=document.createElement("div");
    card.className="binCard";

    const img=document.createElement("img");

    img.src=bin.image;
    img.className="binOption";

    card.appendChild(img);

    card.onclick=()=>{

        const all=document.querySelectorAll(".binCard");

        if(selectedOption===bin.color){

            card.classList.remove("selected");
            selectedOption=null;
            return;

        }

        all.forEach(x=>x.classList.remove("selected"));

        card.classList.add("selected");

        selectedOption=bin.color;

    };

    optionsDiv.appendChild(card);

});

    }

    else{

        questionImage.style.display="none";

        q.options.forEach((option,index)=>{

            const div=document.createElement("div");

            div.className="option";

            div.textContent=option;

            div.addEventListener("click",()=>{

                const all=document.querySelectorAll(".option");

                if(selectedOption===index){

                    div.classList.remove("selected");

                    selectedOption=null;

                    return;

                }

                all.forEach(x=>x.classList.remove("selected"));

                div.classList.add("selected");

                selectedOption=index;

            });

            optionsDiv.appendChild(div);

        });

    }

    scoreText.textContent=score;

}

const correctPopup = document.getElementById("correctPopup");
const wrongPopup = document.getElementById("wrongPopup");
const confettiContainer = document.getElementById("confettiContainer");

submitBtn.addEventListener("click", checkAnswer);

function checkAnswer(){

    if(selectedOption === null){

        alert("Please select an answer.");

        return;

    }

    const q = questions[currentQuestion];

    const optionBoxes = document.querySelectorAll(".option");

    if(q.type==="image"){

        if(selectedOption===q.answer){

            document.querySelector(".selected").classList.add("correct");

            score++;
            scoreText.textContent=score;

            showCorrectPopup();

        }else{

            document.querySelector(".selected").classList.add("wrong");

            showWrongPopup();

            setTimeout(()=>{

                document.querySelector(".selected")?.classList.remove("wrong");
                document.querySelector(".selected")?.classList.remove("selected");

                selectedOption=null;

            },1200);

        }

        return;

    }

}

function showCorrectPopup(){

    correctPopup.classList.remove("hide");

    createConfetti();

    setTimeout(()=>{

        correctPopup.classList.add("hide");

        nextQuestion();

    },1800);

}

function showWrongPopup(){

    wrongPopup.classList.remove("hide");

    setTimeout(()=>{

        wrongPopup.classList.add("hide");

    },1200);

}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < questions.length){

        loadQuestion();

    }

    else{

        finishQuiz();

    }

}

function createConfetti(){

    confettiContainer.innerHTML = "";

    const colors = [

        "#43a047",
        "#1e88e5",
        "#ffca28",
        "#ef5350",
        "#8e24aa",
        "#26c6da"

    ];

    for(let i=0;i<120;i++){

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random()*100 + "%";

        piece.style.background =
            colors[Math.floor(Math.random()*colors.length)];

        piece.style.width =
            (6 + Math.random()*8) + "px";

        piece.style.height =
            (6 + Math.random()*8) + "px";

        piece.style.animationDuration =
            (2 + Math.random()*3) + "s";

        piece.style.animationDelay =
            (Math.random()*0.5) + "s";

        confettiContainer.appendChild(piece);

    }

    // Clear confetti later
    setTimeout(()=>{

        confettiContainer.innerHTML="";

    },4000);

}

function finishQuiz(){

    quizScreen.classList.add("hide");

    resultScreen.classList.remove("hide");

    document.getElementById("finalScore").textContent =
        score + " / " + questions.length;

    let remark = "";

    const percentage = (score / questions.length) * 100;

    if (percentage === 100){

        remark = "🏆 Outstanding! Perfect Score!";

    }

    else if (percentage >= 80){

        remark = "🌟 Excellent Performance!";

    }

    else if (percentage >= 60){

        remark = "👍 Very Good!";

    }

    else if (percentage >= 40){

        remark = "🙂 Good! Keep Learning.";

    }

    else{

        remark = "📚 Practice More and Try Again.";

    }

    document.getElementById("remark").textContent = remark;

}

function restartQuiz(){

    currentQuestion = 0;

    score = 0;

    selectedOption = null;

    scoreText.textContent = "0";

    progressFill.style.width = "10%";

    resultScreen.classList.add("hide");

    quizScreen.classList.remove("hide");

    loadQuestion();

}

document.addEventListener("keydown",function(event){

    const options = document.querySelectorAll(".option");

    // Keys 1-4
    if(event.key >= "1" && event.key <= "4"){

        const index = Number(event.key)-1;

        if(index < options.length){

            options.forEach(opt=>opt.classList.remove("selected"));

            if(selectedOption === index){

                selectedOption = null;

            }
            else{

                options[index].classList.add("selected");

                selectedOption = index;

            }

        }

    }

    // Enter Key
    if(event.key==="Enter" && !quizScreen.classList.contains("hide")){

        checkAnswer();

    }

});

questionImage.onerror = function(){

    this.src =
    "https://via.placeholder.com/250x250?text=Waste+Bin";

};

document.addEventListener("contextmenu",function(e){

    e.preventDefault();

});

document.addEventListener("selectstart",function(e){

    if(e.target.classList.contains("option")){

        e.preventDefault();

    }

});

console.log(
"%cWaste Management Quiz Loaded Successfully!",
"color:green;font-size:18px;font-weight:bold;"
);