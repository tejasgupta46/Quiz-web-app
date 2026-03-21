const questions = [
    {
        question : "Js stands for ?            ",

        answers : [
           {text : "Java script" , correct:true},
           {text : "Java source" , correct:false},
           {text : "Job specification" , correct:false},
           {text : "None" , correct:false}
        ]
    },


    {
    question : "what SEO stands for? ",

    answers : [
       {text : "Search engine operation" , correct:false},
       {text : "Search engine oil" , correct:false},
       {text : "Serch engine optimization" , correct:true},
       {text : "Search everything optimzed" , correct:false}
    ]
},


{
    question : "What is css framework in the given options ? ",

    answers : [
       {text : "Bootstrap" , correct:true},
       {text : "Rust" , correct:false},
       {text : "Flask" , correct:false},
       {text : "None" , correct:false}
    ]

},


{
    question : "what is node js ?",
    answers : [
       {text : "Framework" , correct:false},
       {text : "Runtime environment" , correct:true},
       {text : "Language" , correct:false},
       {text : "All of these " , correct:false}
    ]
},
]


const questionelement = document.getElementById("questionsection")
const answerbuttons = document.querySelector(".buttons")
const nextbutton = document.querySelector(".next")


let currentquestionindex = 0;
let score = 0;


function startquiz(){
   currentquestionindex = 0;
   score = 0 ;
   nextbutton.innerHTML = "Next"
   showquestion();
}

function showquestion(){
   resetstate()
    let currentquestion =  questions[currentquestionindex]
    let questionNo = currentquestionindex + 1;
    questionelement.innerHTML =   questionNo + ".   " + currentquestion.question;

    currentquestion.answers.forEach((answer) => {
        const button = document.createElement("button")
        button.innerHTML= answer.text
        button.classList.add("btn");
        answerbuttons.appendChild(button)

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click" , selectAnswer)
    });
}


function resetstate(){
    nextbutton.style.display ="none" ;
    while(answerbuttons.firstChild){
        answerbuttons.removeChild(answerbuttons.firstChild )
    }
}

function selectAnswer(e){
    const selecttedBtn = e.target
    const isCorrect = selecttedBtn.dataset.correct === "true"
    if(isCorrect){
        selecttedBtn.classList.add("correct")
        score++;
    }

    else{
     selecttedBtn.classList.add("incorrect")
    }


Array.from(answerbuttons.children).forEach(button =>{
    if(button.dataset.correct === "true"){
        button.classList.add("correct")
    }
    button.disabled = "true"

})

nextbutton.style.display = "block"
}


function showscore(){
    resetstate()
    questionelement.innerHTML = `your scored ${score} out of  ${questions.length}`
nextbutton.innerHTML = "play again "
     nextbutton.style.display = "block"

}

function handlenextbutton(){
         currentquestionindex++;
         if(currentquestionindex<questions.length){
            showquestion()
         }

         else{
            showscore()
         }
}

nextbutton.addEventListener("click", () =>{
    if(currentquestionindex<questions.length){
        handlenextbutton()
    }
    else{
        startquiz()
    }
})


startquiz()



