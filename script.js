const startscreen = document.getElementById("start-screen")
const questionscreen = document.getElementById("questions-screen")
const startbutton = document.getElementById("start-btn")
const currentquestion = document.getElementById("question-txt")
const totalquestions = document.getElementById("total")
const currentquestionindex = document.getElementById("current-index")
const myscore = document.getElementById("score")
const sectionquestions = document.getElementById("questions-section")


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


questionIndex = 0
score = 0

startbutton.addEventListener("click",startquiz);


function startquiz(){
    questionIndex = 0;
    score = 0;

    startscreen.classList.remove("active");
    questionscreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    const myquestion = questions[questionIndex]
    currentquestion.textContent = myquestion.question;
    currentquestionindex.textContent = questionIndex+1;
    totalquestions.textContent = questions.length;
    myscore.textContent = score

    myquestion.answers.forEach((element) =>{
        const button = document.createElement("button");
        button.textContent = element.option;
        button.classList.add("answers-btn")
        button.addEventListener("click",selectAnswer);
        sectionquestions.appendChild(button);
        
    })
    
}


function selectAnswer(){

}