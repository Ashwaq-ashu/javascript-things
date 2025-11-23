function x(){
    const s="ashwaq";
    function r(){
        console.log(s);
    }
    r();
}
x();
function red(){
    const soulreaper="matsumoto";
    function blue(){
        console.log(soulreaper);
    }
    return blue;
}
let f=red();
f();
f();

function black(getsuga){
    function green(){
        console.log(getsuga);
    }
    return green;
}
let z=black("man");
z();