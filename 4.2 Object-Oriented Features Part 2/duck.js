var Person = /** @class */ (function () {
    function Person() {
    }
    Person.prototype.quack = function () {
        console.log("pretending");
    };
    return Person;
}());
var duck = new Person();
duck.quack();
