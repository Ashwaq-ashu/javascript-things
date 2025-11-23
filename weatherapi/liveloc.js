const button=document.getElementById("locbutton");


async function getdata(lat,long){
    const promis=await fetch(`http://api.weatherapi.com/v1/current.json?key=deba6e1757784881af9171001250711&q=${lat},${long}&aqi=yes`)
return await promis.json();
}

async function good(position){
    const result= await getdata(position.coords.latitude,
        position.coords.longitude);
    console.log(result);
   

};

function bad(){
    console.log("their was something bad going");
}


button.addEventListener("click",async()=> {
    const result=navigator.geolocation.getCurrentPosition(good,bad)
    
    });
    