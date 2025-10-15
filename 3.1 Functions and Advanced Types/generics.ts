// generic function
// syntax 
function identity<T>(value: T):T{
    return value;
}
// T - placeholder
console.log(identity<number> (12));
console.log(identity<string> ("hello there"));

// another example: 

function swap<T>(a:T, b:T):[T,T]{
 return [b,a];
}
let swapped = swap(10,20);
let swapped1 = swap("one", "two");
console.log(swapped1);