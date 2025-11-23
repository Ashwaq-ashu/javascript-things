const input=document.getElementById("getsuga");
const button=document.getElementById("tensio");
const area=document.getElementById("area");
const Time=document.getElementById("time");
const Temp=document.getElementById("temp");
const Wind=document.getElementById("wind");
const Wcondition=document.getElementById("condition");
async function getdata(city){
    const promis=await fetch(`http://api.weatherapi.com/v1/current.json?key=deba6e1757784881af9171001250711&q=${city}&aqi=yes`)
return await promis.json();
}

button.addEventListener("click",async ()=>{
    const value=input.value;
    const result=await getdata(value);
    console.log(result);
    area.innerText=`${result.location.country},${result.location.region}-${result.location.name}`;
    Time.innerText=result.location.localtime;
    Temp.innerText=result.current.temp_f;
    Wind.innerText=result.current.wind_kph;
    Wcondition.innerText=result.current.condition.text;
   
});