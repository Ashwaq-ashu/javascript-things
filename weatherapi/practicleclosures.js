const MYname= document.getElementById("myname");
const button= document.getElementById("mybtn");
function parentfn(size){
    function childfn(){
        MYname.style.fontSize = `${size}px`;
    }
    return childfn;
}
const size12 = parentfn(60);
const size13 = parentfn(13);
button.addEventListener("click",size12);
