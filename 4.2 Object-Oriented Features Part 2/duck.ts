interface Duck{
    quack():void;
}

class Person{
    quack(){
        console.log("pretending")
    }
}

const duck: Duck = new Person();
duck.quack();
