let input:unknown= "hello";
let strlength1 = (input as string).length;
// as syntax
console.log(strlength1);

// jsx syntax
let strlength2 = (<string>input).length;
console.log(strlength2);