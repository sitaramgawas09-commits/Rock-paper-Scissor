let choice = ["Rock", "Paper", "Scissor"];
let player = document.getElementById("PlayerDisplay");
let Computer = document.getElementById("ComputerDisplay");
let Result = document.getElementById("ResultDisplay");
let count = document.getElementById("count")
let ComputerScore = document.getElementById("ComputerScore")
const PlayerScore = document.getElementById("PlayerScore")

let counter=0
function PlayGame(playerchoice) {
  const ComputerChoice = choice[Math.floor(Math.random() * 3)];
  let result = "";
  
  if (playerchoice === ComputerChoice) {
    result = "Its A Tie";
  } else {
    switch (playerchoice) {
      case "Rock":
        result = ComputerChoice === "Scissor" ? "You WIN" : "You LOSS";
      case "Paper":
         result = ComputerChoice === "Rock" ? "You WIN" : "You LOSS";
      case "Scissor":
              result = ComputerChoice === "Paper" ? "You WIN" : "You LOSS";
        }
  }
  
  if(result==="You WIN"){
    PlayerScore.textContent=counter++;
  }
  else if(result==="You LOSS"){
    ComputerScore.textContent=counter++;
  }

  player.textContent=`PlayerChoice : ${playerchoice}`;
  Computer.textContent=`ComputerChoice : ${ComputerChoice}`;
  Result.textContent=result;
 Result.style.color="black"
  if(result=="You WIN"){
   Result.style.color="Green"
  }
  else if(result=="You LOSS"){
        Result.style.color="Red"
  }

}
