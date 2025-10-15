abstract class Employee{
    constructor(public name: string ){}
    abstract work(): void;
}
class Developer extends Employee{
    work(){
        console.log(`${this.name} writes code`);
    }
}
class Manager extends Employee{
    work(){
        console.log(`${this.name} manages team`);
    }
}
const dev = new Developer("alice");
dev.work();
const manager = new Manager("radhika");
manager.work();