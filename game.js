const number=55;
let guess=0;
do{
    guess=  parseInt(prompt("enter the number"));
    if(guess==number){
        alert("winner");
        break;
    }
}while(guess!=0)