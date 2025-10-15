//what is a class-
var Car = /** @class */ (function () {
    function Car() {
    }
    /**  constructor(brand: string, model: string){
         this.brand = brand;
         this.model = model;
     }**/
    Car.prototype.displayinfo = function () {
        console.log("this car is ".concat(this.brand, " & model is ").concat(this.model));
    };
    return Car;
}());
//const mycar = new Car("tesla", " model S");
//mycar.displayinfo();
var mycar1 = new Car();
mycar1.brand = "telsa";
mycar1.model = "model sa";
mycar1.displayinfo();
