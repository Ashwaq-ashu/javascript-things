const button=document.getElementById("search-button");
const input=document.getElementById("city-input");
const area=document.getElementById("area");
const Time=document.getElementById("time");
const Temp=document.getElementById("temp");

async function getdata(cityname){
    const promis=await fetch(`http://api.weatherapi.com/v1/current.json?key=deba6e1757784881af9171001250711&q=${cityname}&aqi=yes`
);
return await promis.json()

}


button.addEventListener("click",async()=>{
    const value=input.value;
    const result= await getdata(value);
    console.log(result);
    area.innerText=`${result.location.country},${result.location.region}-${result.location.name}`;
    Time.innerText=result.location.localtime;
    Temp.innerText=result.current.temp_c;

    
    
});

