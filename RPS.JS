let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-Score");
const compScorePara=document.querySelector("#comp-Score");

const genCompChoice=()=>{
 const options=["rock","paper","scissor"]; 
 const randIdx=Math.floor(Math.random()*3);
 return options[randIdx];
}
const drawGame=()=>{

    msg.innerText="Game was Draw.Play Again";
    msg.style.backgroundColor="rgb(1, 1, 12)";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="Green";
    }
    else{
        compScore++;
       
        compScorePara.innerText=compScore;
        msg.innerText=`You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="Red";
    }
};
const playGame=(userChoice)=>{
  //console.log("user choice=",userChoice);
  //generate computer choice-> modular programing
  const compChoice=genCompChoice();
  //console.log("Comp Choice=",compChoice);
  
  if(userChoice===compChoice)
  {
   drawGame();
  }
  else{
    let userWin=true;
    if(userChoice==="rock"){
        //scissors,paper
        userWin=compChoice==="paper"?false:true;
    }
    else if(userChoice==="paper")
    {
        //rock,scissor
        userWin=compChoice==="scissor"?false:true;
    }
    else{
        //rock,paper
        userWin=compChoice==="rock"?false:true;
    }
     showWinner(userWin,userChoice,compChoice);
  }
};


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
});