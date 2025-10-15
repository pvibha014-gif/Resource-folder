// declaration merging 

// use cases- extending interfaces across files , add additional methods, flexible composable apis



interface Person{
    name: string
}
interface Person{
    age:number
}

const p:Person={
    name: "aditya",
    age: 25
}


//namspace


namespace Mylib{
    export function greet(){
        return "good morning";
    }
}
namespace Mylib{
    export function farewell(){
        return "good bye";
    }
}

console.log(Mylib.greet()); // good morning
console.log(Mylib.farewell()); // good bye



