//generic classes are classes that can be used as a template for various data types 
// 1. Use case avoid duplicate functions. 2. it creates resuable code. 

//loosly typed function
// <T> IS A TYPE VARIABLE- PLACEHOLDER


// generic functions

function identity<T>(data: T): T{
return data
}
const result = identity<string>("module 10");
const result1 = identity<number>(1);

function reverseArray<T>(arr: T[]):T[]{
    return arr.slice().reverse();
}
const reversed = reverseArray([1,2,3]);
const reversed1 = reverseArray(["a","b","c"]);

// generic interfaces

interface Box<T>{
    contents: T;
}

const stringBox: Box<string> ={contents: "hey"};
const stringBox1: Box<number> ={contents: 100};

// generic constraints --{extends}

function logLength<T extends{length: number}>(item:T):void{
    console.log(item.length)
}
logLength("typescript"); //--> string has length
logLength([1,2,3])
// logLength(123) this will throw an error because number 123 doesnt have any length!


//generic classes

class Stack<T>{
    private items: T[] = [];
    push(item:T):void{
        this.items.push(item);
    }
    pop():T | undefined{
   return this.items.pop()
    }
}

const numStack = new Stack<number>();
numStack.push(10);
numStack.push(20);
const value = numStack.pop();


// example of multiple type parameters

function identityy<T, U>(data: T, b: U): [T,U]{
    return [data, b];
    }

    const p = identityy("index", 21);


