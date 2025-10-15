//  1. return type- type of output

function add(a:number, b:number):number{
    return a+b;
    }

//never

function throwErr(msg:string):never {
    throw new Error(msg);
}