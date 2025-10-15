export function add(a: number, b:number): number{
    return a + b;
}
export function subtract(a:number, b:number): number{
    return a-b;
}
export function multiply(a:number, b:number):number{
    return a*b;
}

export function d(a:number, b:number):number{
if(b===0) throw new Error("cannot divide by zero");
return a/b;
}