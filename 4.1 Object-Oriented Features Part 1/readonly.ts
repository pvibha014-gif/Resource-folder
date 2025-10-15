class Student{
    readonly id:number;
    constructor(public name: string, id:number){
        this.id = id;
    }
}
const student1 = new Student("neha",101);
console.log(student1.id);
student1.id = 103;