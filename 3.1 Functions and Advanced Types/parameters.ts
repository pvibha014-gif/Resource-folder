//  explicit

function add(a:number, b:number):number{
return a+b;
}

// default 

function subtract(a:number, b:number= 18):number{
    return a-b;
    }

//normal
function greet(name:string, age:number){
    return `hy ${name}, you are ${age} year old.`
}

//option

function greet1(name:string, age?:number){
    return age? `hy ${name}, you are ${age} year old.`: `hy ${name}!`;
}
console.log(greet1("arjun"));

console.log(greet1("arjun", 20));

// REST PARAMETERS - multiple arguments.

function sum(...number: number[]): number{
    return number.reduce((acc, num)=>acc +num,0)
}
console.log(sum(1,2,3));
console.log(sum(1,2,3,4));