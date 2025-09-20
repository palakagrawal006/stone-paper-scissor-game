let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  //stone paper scissor
  const options = ["stone", "paper", "scissor"];
  const randomIdx = Math.floor(Math.random() * 3);

  return options[randomIdx];
};



const drawGame = () => {
  msg.innerText = "Game draw , play again";
  msg.style.backgroundColor = " #46351D";
};



const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    //true
    userScore++;
    userScorePara.innerText = userScore;

    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  }
  
  else {
    compScore++;
    compScorePara.innerText = compScore;

    msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};



const playGame = (userChoice) => {

  //generate computer choice
  let compChoice = genCompChoice();

  if (userChoice === compChoice) {
    //draw game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "stone") {
      //scissor , paper
      userWin = compChoice === "paper" ? false : true;
    }
    if (userChoice === "paper") {
      //scissor , stone
      userWin = compChoice === "scissor" ? false : true;
    }
    if (userChoice === "scissor") {
      //stone , paper
      userWin = compChoice === "stone" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
  }
};



choices.forEach((choice) => {
  // choice -> div

  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
