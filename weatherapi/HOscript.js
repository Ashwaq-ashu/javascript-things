/*const multy=(a)=>(b)=>(c)=>a*b*c;
console.log(multy(23)(32)(10));
function sendmail(to){
    return function(subject){
        return function(body){
            console.log(`sending the mail to ${to} with the subject ${subject}:${body}`);
        }
    }
}*/
const sendmail=(to)=>(subject)=>(body)=>`sending the mail to ${to} with the subject ${subject}:${body}`;
let step1=sendmail("skashwaq1707@gamil.com");
let step2=step1("hey nigga thier is alot to learn");
console.log(step2("revise everything after all done"));