//javascript is so goated that in the arrays we can store different data types
const bhai=["ashwaq",19,10.00,93,true];
console.log(bhai);
console.log(typeof(bhai[2]));
//function as a variable
for(let i=0;i<bhai.length;i++){
    console.log(bhai[i]);
}
console.log(bhai.reverse)
bhai.push("hello");
console.log(bhai);
bhai.push({name:"vaghar",age:200});
console.log(bhai);
function Hey(name){
    console.log("hello "+name);

}
bhai.forEach(Hey)

bhai.forEach((item)=>console.log("item is "+item));