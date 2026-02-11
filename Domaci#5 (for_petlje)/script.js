let cars =  ["Toyota", "AlfaRomeo", "Suzuki", "Porsche", "Mustang", "Audi"];

for (let i = 0; i < cars.length; i++) {
    cars = cars.filter(includes => includes !== "AlfaRomeo");
    cars = cars.filter(includes => includes !== "Audi");

    console.log(cars[i]);
}










