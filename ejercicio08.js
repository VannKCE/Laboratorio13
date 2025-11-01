console.log("Ejercicio 08");

let productos = new Map([
  ["Leche", 3.5],
  ["Arroz", 5],
  ["Azúcar", 4.2],
  ["Sal", 2.3]
]);

let suma = 0;

for (let [producto, precio] of productos) {
  suma += precio;
}

console.log("Precio total:" + suma);
