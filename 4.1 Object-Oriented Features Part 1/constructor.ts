//what is a class-

class Car{
   brand: string;
    model:string;
   /**  constructor(brand: string, model: string){
        this.brand = brand;
        this.model = model;
    }**/
    displayinfo(){
        console.log(`this car is ${this.brand} & model is ${this.model}`);
    }

}
//const mycar = new Car("tesla", " model S");
//mycar.displayinfo();

const mycar1 = new Car();
mycar1.brand = "telsa";
mycar1.model = "model sa"
mycar1.displayinfo();