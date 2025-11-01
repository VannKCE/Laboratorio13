console.log(`Ejercicio 11`);
let auto = {
    marca: `Toyota`,
    modelo: `Corolla`,
    año: 2022,

    detalles: function() {
        console.log(`Marca: ${this.marca}`);
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Año: ${this.año}`);
    }
};

auto.detalles();