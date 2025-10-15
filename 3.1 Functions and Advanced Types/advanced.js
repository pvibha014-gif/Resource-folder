//keyof - get the key of an object
// name, age
//console.log(PersonKeys);
// typeof -> inferance
var Person1 = { name: "arjun", age: 27 };
var anotherPerson = { name: "riya", age: 19 };
console.log(anotherPerson);
//index types:
// number(20)
function getProperty(obj, key) {
    return obj[key];
}
var brand = { car: "car_name", dob: 2 };
console.log(getProperty(brand, "car"));
