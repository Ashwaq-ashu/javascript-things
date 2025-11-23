function add(a,b,cb){
    let y=a+b;
    cb(y);

}
add(2,3,function(val){
    console.log(val);
});
add(24,56,(val)=>console.log(val));
add(23,45,(res)=>console.log(res));
add(34,23,function(val){
    console.log(val);
});
add(2,2,function(val){
    console.log(val);
});
add(4,6,(val)=>console.log(val));
function multiply(a,b,cb){
    let r=a*b;
    cb(r);
    return ()=>console.log(r);
}
let k=multiply(3,5,()=>{});
    k();
