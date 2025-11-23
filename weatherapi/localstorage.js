const tell=document.getElementById("iput");
const button=document.getElementById("click");
const change=document.getElementById("change");
button.addEventListener("click",()=>{
    const value=tell.value;
    console.log(value);
    localStorage.setItem("soulreaper",value);
    location.reload();
});
window.addEventListener("load",()=>{
    const value=localStorage.getItem("soulreaper");
    change.innerText=value;
})

 