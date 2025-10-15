//  explicit
function add(a, b) {
    return a + b;
}
// default 
function subtract(a, b) {
    if (b === void 0) { b = 18; }
    return a - b;
}
//normal
function greet(name, age) {
    return "hy ".concat(name, ", you are ").concat(age, " year old.");
}
//option
function greet1(name, age) {
    return age ? "hy ".concat(name, ", you are ").concat(age, " year old.") : "hy ".concat(name, "!");
}
console.log(greet1("arjun"));
console.log(greet1("arjun", 20));
// REST PARAMETERS
function sum() {
    var number = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        number[_i] = arguments[_i];
    }
    return number.reduce(function (acc, num) { return acc + num; }, 0);
}
console.log(sum(1, 2, 3));
console.log(sum(1, 2, 3, 4));
