console.log("Pelisivu ladattu");


const params = new URLSearchParams(window.location.search);

const quizId = params.get("id");


// Haetaan oikea visa
const currentQuiz = quizzes.find(quiz => quiz.id === quizId);


// Näytetään otsikko ja kuvaus

document.getElementById("title").textContent = currentQuiz.title;

document.getElementById("description").textContent = currentQuiz.description;


// Haetaan elementit

const answerContainer = document.getElementById("answers");

const answerInput = document.getElementById("answerInput");

const submitButton = document.getElementById("submitButton");

const scoreElement = document.getElementById("score");

let timeLeft = currentQuiz.time;

let timerInterval;

let foundPlayers = [];
let score = 0;


// Tallennetaan löydetyt vastaukset

let foundAnswers = [];


// Näytetään vuodet

if(currentQuiz.type === "year") {


    currentQuiz.data.forEach(item => {


        const row = document.createElement("div");

        row.className = "answer-row";


        row.innerHTML = `

            <span>${item.year}</span>

            <span id="year-${item.year}">
                ❌
            </span>

        `;


        answerContainer.appendChild(row);


    });


}


else if(currentQuiz.type === "grouped-list") {


    Object.keys(currentQuiz.data).forEach(year => {


        const row = document.createElement("div");

        row.className = "year-card";


        row.innerHTML = `

        <button id="year-title-${year}" onclick="toggleYear('${year}')">
            ▶ ${year} (0/${currentQuiz.data[year].length})
        </button>

            <div id="players-${year}" style="display:none;"></div>

        `;


        answerContainer.appendChild(row);


    });


}


// Vastauksen tarkistus

submitButton.addEventListener("click", checkAnswer);
answerInput.addEventListener("keydown", function(event) {

    if(event.key === "Enter") {

        checkAnswer();

    }

});


function checkAnswer(){

    const userAnswer = answerInput.value.trim().toLowerCase();

    if(userAnswer === ""){
        return;
    }

    let correct = false;

    if(currentQuiz.type === "year"){

        correct = checkYearAnswer(userAnswer);

    }

    else if(currentQuiz.type === "grouped-list"){

        correct = checkGroupedListAnswer(userAnswer);

    }

    showFeedback(correct);

    answerInput.value = "";
    answerInput.focus();

}

    function checkYearAnswer(userAnswer){
     let result = "wrong";

    currentQuiz.data.forEach(item => {


        const possibleAnswers = [
            item.answer,
            ...(answers[item.answer] || [])
        ];


        const isCorrect = possibleAnswers.some(answer =>
            userAnswer === answer.toLowerCase()
        );

        if(isCorrect && foundAnswers.includes(item.year)){

            result = "already";

        }

        if(isCorrect && !foundAnswers.includes(item.year)){

            result = "correct";
            foundAnswers.push(item.year);


            const yearElement = document.getElementById(
                "year-" + item.year
            );


            yearElement.textContent =
                "✅ " + item.answer;


            yearElement.style.color = "green";


            if(foundAnswers.length === currentQuiz.data.length){

                endGame();

                document.getElementById("resultTitle").textContent =
                    "🎉 Onneksi olkoon!";

            }
            
        }


    });


    scoreElement.textContent = foundAnswers.length;
    return result;

}

startTimer();


function startTimer(){

    updateTimer();


    timerInterval = setInterval(() => {

        timeLeft--;

        updateTimer();


        if(timeLeft <= 0){

            clearInterval(timerInterval);

            endGame();

        }


    }, 1000);

}



function updateTimer(){

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;


    if(seconds < 10){

        seconds = "0" + seconds;

    }


    document.getElementById("timer").textContent =
        minutes + ":" + seconds;

}

function endGame(title = "⏰ Aika loppui") {

    

    clearInterval(timerInterval);

    answerInput.disabled = true;
    submitButton.disabled = true;

    document.getElementById("result").style.display = "block";
     document.getElementById("resultTitle").textContent = title;

    let found;
    let total;

    if(currentQuiz.type === "year"){

        found = foundAnswers.length;
        total = currentQuiz.data.length;

    }

    else if(currentQuiz.type === "grouped-list"){

        found = foundPlayers.length;

        total = Object.values(currentQuiz.data)
            .reduce((sum, players) => sum + players.length, 0);

    }

    document.getElementById("resultScore").textContent =
        `Löysit ${found} / ${total}`;

    showMissingAnswers();

}

function showMissingAnswers(){

    const missingContainer =
        document.getElementById("missingAnswers");

    missingContainer.innerHTML = "";

    if(currentQuiz.type === "year"){

        currentQuiz.data.forEach(item => {

            if(!foundAnswers.includes(item.year)){

                const row = document.createElement("p");

                row.textContent =
                    "❌ " +
                    item.year +
                    " - " +
                    item.answer;

                missingContainer.appendChild(row);

            }

        });

    }

    else if(currentQuiz.type === "grouped-list"){

        for(const year in currentQuiz.data){

            currentQuiz.data[year].forEach((player, index) => {

                if(!foundPlayers.includes(`${year}-${index}`)){

                    const row = document.createElement("p");

                    row.textContent =
                        `❌ ${year} - ${player}`;

                    missingContainer.appendChild(row);

                }

            });

        }

    }

}

answerInput.focus();


function toggleYear(year) {


    const container =
        document.getElementById("players-" + year);


    if(container.style.display === "block") {

        container.style.display = "none";

        return;

    }


    container.style.display = "block";


    const players = currentQuiz.data[year];


    container.innerHTML = "";


    players.forEach((player, index) => {


        const row = document.createElement("div");

        row.className = "answer-row";


        row.innerHTML = `

            <span>
                ${index + 1}.
            </span>

           <span id="${year}-player-${index}">
            ${
                foundPlayers.includes(`${year}-${index}`)
                ? "✅ " + player
                : "❌"
            }
        </span>

        `;


        container.appendChild(row);


    });

    const yearScore = players.filter((player, index) =>
    foundPlayers.includes(`${year}-${index}`)
        ).length;


        const yearTitle = document.getElementById(
            "year-title-" + year
        );


        if(yearTitle){

        yearTitle.textContent =
        `${year} (${yearScore}/${players.length})`;

        }
}


function checkGroupedListAnswer(userAnswer){
    let result = "wrong";

    for(const year in currentQuiz.data){


        const players = currentQuiz.data[year];


        players.forEach((player, index) => {


            if(player.toLowerCase() === userAnswer){


                const key = `${year}-${index}`;
                if(foundPlayers.includes(key)){

                     result = "already";

                }

                if(!foundPlayers.includes(key)){

                    result = "correct";

                foundPlayers.push(key);

                score++;

                const yearPlayers = currentQuiz.data[year];


                const yearScore = yearPlayers.filter((player, index) =>
                    foundPlayers.includes(`${year}-${index}`)
                ).length;


                const yearTitle = document.getElementById(
                    "year-title-" + year
                );


                if(yearTitle){

                    yearTitle.textContent =
                         `▶ ${year} (${yearScore}/${yearPlayers.length})`;

                    }

                }


                const element = document.getElementById(
                    `${year}-player-${index}`
                );


                if(element){

                    element.textContent =
                        "✅ " + player;

                }


            }


        });


    }

    scoreElement.textContent = score;

    const totalPlayers = Object.values(currentQuiz.data)
    .reduce((sum, players) => sum + players.length, 0);

    if(foundPlayers.length === totalPlayers){

    endGame("🎉 Onneksi olkoon!");

    }
    return result;
}

function confirmExit(){

    if(foundPlayers.length > 0 || foundAnswers.length > 0){

        return confirm(
            "Haluatko varmasti poistua? Pelin tulos menetetään."
        );

    }

    return true;

}

function showFeedback(type){

    const feedback = document.getElementById("feedback");

    if(type === "correct"){

        feedback.textContent = "✅ Oikein!";
        feedback.className = "correct";

    }

    else if(type === "already"){

        feedback.textContent = "🔁 Löysit tämän jo!";
        feedback.className = "already";

    }

    else{

        feedback.textContent = "❌ Ei löytynyt";
        feedback.className = "wrong";

    }


    setTimeout(() => {

        feedback.textContent = "";
        feedback.className = "";

    }, 700);

}