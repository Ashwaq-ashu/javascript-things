const actual=23;
let real=0;
do{
    let real= parseInt(prompt("enter the number: "));
    if(real==actual){
        alert("you won the match");
        break;
    }
}while(real!=0);
