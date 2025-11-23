const array = [34,"ashwaq",'A',45];
array[0]="getsuga tensio";
for(let i=0;i<array.length;i++){
    console.log(array[i]);
};
const ashwaq=[{school:"geetangali"},"yokaso","getsuga","hadono",99];
console.log(ashwaq);
console.log(ashwaq.reverse());
const benzama=[15,23,45,67];
benzama.push("hadono")
console.log(benzama);
for(let u=0;u<benzama.length;u++){
    console.log(benzama[u]);
}
console.log(benzama.indexOf(67));
benzama.pop();
console.log(benzama);

console.log(benzama.concat(array));
benzama.forEach((val)=>console.log(val));
let newarr=[];
benzama.forEach((val)=>newarr.push(val));
console.log(newarr);
function win(n){
    return n*2;

}
newarray=benzama.map(win);
console.log(newarray);
let ans=benzama.find((val)=>val===15);
console.log(ans);
let red=benzama.findIndex((val)=>val===15);
console.log(red);
const yetti=benzama.filter((val)=>val%2===0);
console.log(yetti);