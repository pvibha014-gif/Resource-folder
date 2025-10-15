//keyof - get the key of an object

type Person = {name: "vibha"; age: 25};
type PersonKeys = keyof Person;
// name, age
//console.log(PersonKeys);

// typeof -> inferance

const Person1 = {name: "arjun", age:27};
type Persontype = typeof Person1;

const anotherPerson: Persontype = {name:"riya", age:19};
console.log(anotherPerson);

//index types:
                            // number(20)

function getProperty<T,k extends keyof T>(obj:T, key:k): T[k]{
    return obj[key];

}
const brand= {car:"car_name", dob: 2};
console.log(getProperty(brand, "car"));

// partial and readonly
//partial= usecase: when we try to fill a form
//address 1 
//address 2

type UserProfile = {
    name: string;
    age: number;
    address: string;
}


let draftuser: Partial<UserProfile> ={name:"aditi"};
draftuser.age= 29;


// Readonly -  is used when we dont want to modify something

interface Todo {
    title: string;
  }
   
  const todo: Readonly<Todo> = {
    title: "Delete inactive users",
  };
   
  todo.title = "Hello";