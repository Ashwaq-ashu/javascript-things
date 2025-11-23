function adder(num){
    function substitue(ichigo){
        console.log(num+ichigo);
    }
    return substitue;
}
const addto8 = adder(8);
addto8(3);
addto8(78);