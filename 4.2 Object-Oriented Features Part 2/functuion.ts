//function interfaces 

interface GreetFuntion{
    (name:string) : string;
}
const greet: GreetFuntion  = (name)=>{
    return `hello ${name}`;
}