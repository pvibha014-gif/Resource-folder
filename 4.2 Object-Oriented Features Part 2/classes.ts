interface Animal{
    name:string;
    makesound():void;
}

class Dog implements Animal{
    name:string;
    constructor(name:string){
        this.name = name;

    }

    makesound(): void {
        console.log("dogs bark!")
    }
}

const dogg = new Dog("bruno");
dogg.makesound();
