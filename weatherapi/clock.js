const button=document.getElementById("stop-button");
const inputspecifier=document.getElementById("input");

function show(){
    const realtime=new Date();
    const real=`${realtime.getHours()}:${realtime.getMinutes()}:${realtime.getSeconds()} and the date is ${realtime.getDate()}`;
   
    document.getElementById("time").innerText=real;
}
show();
let interval=setInterval(show,1000);

button.addEventListener("click",()=>{


    clearInterval(interval);

})
    
