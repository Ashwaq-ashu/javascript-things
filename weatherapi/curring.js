function mult(a){
    return function(b){
        return function(c){
            return (a*b*c);
        };
    };
};
console.log(mult(4)(45)(1000));