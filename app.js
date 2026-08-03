const quizList = document.getElementById("quizList");


quizzes.forEach(quiz => {


    const button = document.createElement("button");


    button.innerHTML = `

    ⚾ ${quiz.category}

    <br>

    <strong>${quiz.title}</strong>

    <br>

    <small>${quiz.description}</small>

    `;


    button.onclick = function(){

        window.location.href =
        "quiz.html?id=" + quiz.id;

    };


    quizList.appendChild(button);


});