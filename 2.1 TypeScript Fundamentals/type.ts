// types - 7 types

let age = 20; //numbers in it 

let words = ["one", "two"];

let city: string=  "delhi"; // 

let quiz: boolean= true; // true or false

let namee: string| null = null;


//undefined

let a : number;
//console.log(a);

let andd: bigint= 12222n;


// symbol - immutable and unique 

const id = Symbol("id");

let User= {
    name:"vibha",
    [id]: 123 // id: 123
};
//User.id = 232;
console.log(User[id]);



// where is symbol used and symbol.for()


