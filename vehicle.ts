// 1. The Vehicle interface: describes the shape every vehicle must have.
//    An interface can't contain implementation code, so implementers decide
//    what start() logs (a generic vehicle would log "Engine started").
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Car implements Vehicle.
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// 3. Create an instance of Car.
const myCar = new Car("Toyota", "Corolla", 2022);
console.log(`${myCar.year} ${myCar.make} ${myCar.model}`);

// 4. Call start() to verify the message.
myCar.start();
