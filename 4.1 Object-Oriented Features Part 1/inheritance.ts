class Animal{ //[parent class]
    constructor(public name:string){}
    makeSound(){
        console.log("animals make sound!");
    }}

    class Dog extends Animal{ //[child class]
     constructor(name:string, public breed:string){
        super(name) // calls parent constructor 
     }
     makeSound(): void{
         console.log("dogs bark") //method overriding
     }
    }

    const dog = new Dog("tommy", "labrrador");
    dog.makeSound();
    console.log(dog.name);
    console.log(dog.breed);

