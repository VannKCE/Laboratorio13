console.log("Ejercicio 09");
const contarPalabras = (texto) => {
    const palabras = texto.toLowerCase().split(" ");
    const mapa = new Map();

    for (let palabra of palabras) {
        if (mapa.has(palabra)) {
        mapa.set(palabra, mapa.get(palabra) + 1);
        } else {
        mapa.set(palabra, 1);
        }
    }

    return mapa;
}

console.log(contarPalabras("sol luna sol sol estrella luna"));