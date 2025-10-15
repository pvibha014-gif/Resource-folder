var Dog = /** @class */ (function () {
    function Dog(name) {
        this.name = name;
    }
    Dog.prototype.makesound = function () {
        console.log("dogs bark!");
    };
    return Dog;
}());
var dogg = new Dog("bruno");
dogg.makesound();
