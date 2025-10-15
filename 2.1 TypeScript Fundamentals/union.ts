// union

let id: string|number;
id = 101;
id= "one"

//intersection

type Person = {name: string};
type Employer = { id: number};


type Developer = Person & Employer;
const dev: Developer = {name: "rohan", id: 111};
console.log(dev.id);
console.log(dev);

// questions

let age: number = null;
// what if we try to use const enum during run time

