let c= 0;
let u = 0;
let winning = document.querySelector(".msg");
let user = document.querySelector("#you");
let computer = document.querySelector("#comp")
function fromcomp(){
    let arr = ["rock","paper","scissor"];
     let move = "";
    const idx = Math.floor(Math.random()*3);//to bring random in range 0-2;
    if(idx==0) move = "rock";
    else if(idx==1) move = "paper";
    else move = "scissor";
    return move;
}

function playgame(choice_id){
    console.log("user_id :",choice_id);
     let m = fromcomp();

     if(m=="rock"&&choice_id=="paper"){
        winning.innerText = "Congratulations!! ||You won||";
        u = u + 1;
        user.innerText = u;
     }
      if(m=="rock"&&choice_id=="scissor"){
        winning.innerText = "OOPS!! ||You lost||";
        c = c + 1;
        computer.innerText = c;
     }
      if(m=="rock"&&choice_id=="rock"){
        winning.innerText = "||Its a Tie||";
     }
      if(m=="paper"&&choice_id=="rock"){
        winning.innerText = "OOPS!! ||You lost||";
        c = c + 1;
        computer.innerText = c;
     }
     if(m=="paper"&&choice_id=="paper"){
        winning.innerText = "||Its a Tie||";
     }
    if(m=="paper"&&choice_id=="scissor"){
        winning.innerText = "Congratulations!! ||You won||";
        u = u + 1;
        user.innerText = u;
     }

     if(m=="scissor"&&choice_id=="rock"){
        winning.innerText = "Congratulations!! ||You won||";
        u = u + 1;
        user.innerText = u;
     }

     if(m=="scissor"&&choice_id=="scissor"){
        winning.innerText = "||Its a Tie||";
     }
     if(m=="scissor"&&choice_id=="paper"){
        winning.innerText = "OOPS!! ||You lost||";
        c = c + 1;
        computer.innerText = c;
     }
     
}


const choices = document.querySelectorAll(".choice");
choices.forEach((ch)=>{
    ch.addEventListener("click",()=>{
        const choice_id  = ch.getAttribute("id");
       playgame(choice_id);
    })
})