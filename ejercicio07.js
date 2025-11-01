console.log("Ejercicio 07");
function tieneDuplicados(arr) {
    const set = new Set(arr);
    return set.size !== arr.length;
}

console.log(tieneDuplicados([1, 2, 2, 3, 1, 7, 6]));