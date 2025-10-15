// generic function
// syntax 
function identity(value) {
    return value;
}
// T - placeholder
console.log(identity(12));
console.log(identity("hello there"));
// another example: 
function swap(a, b) {
    return [b, a];
}
var swapped = swap(10, 20);
var swapped1 = swap("one", "two");
console.log(swapped1);
