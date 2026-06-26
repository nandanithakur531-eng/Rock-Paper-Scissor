let userScore=0;
let computerScore=0;

const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');

let userScorePara=document.querySelector('#user-score');
let compScorePara=document.querySelector('#computer-score');

const genCompChoice=()=>{
    const options=['rock','paper','scissor'];
    //generate random number
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];

}

//for game draw
const drawGame=()=>{
     msg.innerText='Game was draw. Play again!';
    msg.style.backgroundColor=' rgb(10, 10, 73)';
    
};

//for show winner
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You win!,Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor='green';
    }else{
        computerScore++;
        compScorePara.innerText=computerScore;
        msg.innerText=`You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor='red';
    }
    
};

const playGame=(userChoice)=>{
    console.log('user choice=',userChoice);
    //generate computer choice
    const compChoice = genCompChoice();
    console.log('computer choice=',compChoice);

   // for checking choice
   if (userChoice===compChoice){
      //draw game
    drawGame();                  
   }else{
    let userWin=true;              // assume we will win

    if(userChoice==='rock'){
         //scissor,paper
     userWin= compChoice==='paper'? false:true;    
    }
    else if(userChoice==='paper'){
        //rock,scissor
        userWin=compChoice==='scissor'? false:true;
    }
    else{
        //rock,paper
        userWin=compChoice==='rock'? false:true;
    }
     showWinner(userWin,userChoice,compChoice);
    }

 };

choices.forEach((choice)=>{
    // console.log(choice);
    choice.addEventListener('click',()=>{
        const userChoice=choice.getAttribute('id');
        playGame(userChoice);
    });
});