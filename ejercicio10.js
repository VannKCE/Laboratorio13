console.log("Ejercicio 10");
const invertirMap = (map) => {
    const mapa = new Map();

    for (let [clave, valor] of map) {
        mapa.set(valor, clave);
    }
    return mapa;
}

let capitales = new Map([
    ["Perú", "Lima"],
    ["Chile", "Santiago"]
]);

console.log(invertirMap(capitales));