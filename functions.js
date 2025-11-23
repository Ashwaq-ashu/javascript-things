const myfunction=()=>{
    console.log("hey");
};
const add=(a,b)=>{
    return a+b;
};
console.log(add(5555,7890));
const mul=(a,b)=>{
    return a*b;
};
console.log(mul(45,67));
const div=(a,b)=>{
    return b/a;
};
console.log(div(2,5486256));
function multiply(num1, num2, num3){
    console.log(num1*num2*num3);
}
multiply(3,4,6);
const fun=()=>{
    console.log("getsuga tensio");
}
fun();
const u=(a,b)=>a*b;
console.log(u(3,2));
function plus(a,b,cb){
    let y=a+b;
    cb(y);
}
plus(2,3,function(x){
    console.log(x);
});
function addition(a,b,cb){
    const tt=a+b;
    cb(tt);
}
addition(45,23,(val)=>console.log(val));
