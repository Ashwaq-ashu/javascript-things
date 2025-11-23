function sum(){
    console.log(arguments);
    let finalsum=0;
    for(let i=0;i<arguments.length;i++){
        
        finalsum=finalsum+arguments[i];
    }
    return finalsum;
};
let result=sum(10,20,30,40,50);
console.log(result);
