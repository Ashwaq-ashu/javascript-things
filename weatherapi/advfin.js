const getsuga=(a,b)=>{
    return a+b;
}
result = getsuga(5,10);
console.log(result);
//call back function
function sum(c,d,apply){
    let sum=c+d;
    apply(sum);
}
sum(4,3,function(rem){
    console.log("the sum is "+rem);
})
sum(23,34,(yoo)=>{console.log("the sum is "+yoo);});