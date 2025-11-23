//generic function
function add(a,b){
    return a+b;
}


function square(n){
    return n*n;
}
function composition(f1,f2){
    return function(a,b){
        return f2(f1(a,b));

    }
}
const fs=(f1,f2)=>(a,b)=>(f2(f1(a,b)));
const result= composn(add,square);
console.log(result(3,4));