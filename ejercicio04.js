console.log("Ejercicio 04");
//rea una función filtrarYTransformar(arr) que reciba un arreglo de números y:
// Elimine los valores negativos
// Eleve los restantes al cuadrado
//Devuelva la suma total de esos cuadrados.
function filtrarYTransformar(arr) {
    let positivos = arr.filter(num => num>0);
    let cuadrados = positivos.map(num => num*num);
    let suma = 0;
    for (let num of cuadrados) {
        suma += num;
    }
    return {positivos, cuadrados, suma};

}

console.log(filtrarYTransformar([2, -3, 4, -1, 5]));