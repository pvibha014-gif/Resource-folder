interface Person{
    name:string;
}

interface Employee extends Person{
    employeId :number;
}
const emp: Employee = {
    name: "aman",
    employeId: 11
}
console.log(emp.name)