console.log("Ejercicio 12");
function contarLetras(texto) {
    const conteo = {};
    texto = texto.toLowerCase();

    for (let letra of texto) {
        if (letra === " ") continue;
        conteo[letra] = (conteo[letra] || 0) + 1;
    }
    return conteo;
}

console.log(contarLetras("banana"));
