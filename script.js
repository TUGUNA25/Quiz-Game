const startscreen = document.getElementById("start-screen")
const questionscreen = document.getElementById("questions-screen")
const startbutton = document.getElementById("start-btn")
const currentquestion = document.getElementById("question-txt")
const totalquestions = document.getElementById("total")
const currentquestionindex = document.getElementById("current-index")
const myscore = document.getElementById("score")
const sectionquestions = document.getElementById("questions-section")
const resultscreen = document.getElementById("result-screen")
const lastresult = document.getElementById("correct")
const totalResult =document.getElementById("total-result")
const restart = document.getElementById("restart-btn")


questions = [
    {
        question : "ვინ იყო გიორგი უგულავას ყოფილი?",
        answers : [
            {option:"საბა ესართია", correct: false},
            {option:"რატი ჩიხლაძე", correct: false},
            {option:"თეკლა ფანჯარაძე", correct: false},
            {option:"ლიზი კოპალაძე", correct:true}
        ] 
    },
    {
        question : "სად მოხდა ტრაგიკული შემთხვევა რომელსაც კინაღამ იმსხვერპლა ახალგაზრდა ბიჭი დავით გიორგაძე",
        answers : [
            {option:"ბათუმი", correct: false},
            {option:"ზესტაფონი", correct: true},
            {option:"ქუთაისი", correct: false},
            {option:"ყაზბეგი", correct:false}
        ] 
    }
]


let questionIndex = 0
let score = 0
let answersDisabled = false;

startbutton.addEventListener("click",startquiz);


function startquiz(){
    questionIndex = 0;
    score = 0;

    startscreen.classList.remove("active");
    questionscreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answersDisabled = false;
    sectionquestions.innerHTML = " ";
    const myquestion = questions[questionIndex]
    currentquestion.textContent = myquestion.question;
    currentquestionindex.textContent = questionIndex+1;
    totalquestions.textContent = questions.length;
    myscore.textContent = score

    myquestion.answers.forEach((element) =>{
        const button = document.createElement("button");
        button.textContent = element.option;
        button.classList.add("answers-btn")
        button.dataset.correct = element.correct;
        button.addEventListener("click",selectAnswer);
        sectionquestions.appendChild(button);
        
    })
    
}


function selectAnswer(event){
    if(answersDisabled) return
    answersDisabled = true

    const selectbutton = event.target;
    Array.from(sectionquestions.children).forEach((button) => {
        if(button.dataset.correct === "true")
            button.classList.add("correct")
        else if (selectbutton === button){
            button.classList.add("incorrect")
        }
    })

    if(selectbutton.dataset.correct === "true"){
        score +=1
        myscore.textContent = score
    }

    setTimeout(() => {
        questionIndex += 1;

        if(questionIndex < questions.length){
            showQuestion()
        }
        else{
            showResult()
        }
     },1000);

}


function showResult(){
    questionscreen.classList.remove("active")
    resultscreen.classList.add("active")
    lastresult.textContent = score
    totalResult.textContent = questions.length

    restart.addEventListener("click",restartquiz)
}

function restartquiz(){
    resultscreen.classList.remove("active");
    startscreen.classList.add("active");
}