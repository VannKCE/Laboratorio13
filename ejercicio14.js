console.log("Ejercicio 14");
function gestionarEmpleados(empleados) {
    const mapaAreas = new Map();

    for (let emp of empleados) {
        if (!mapaAreas.has(emp.area)) {
            mapaAreas.set(emp.area, { empleados: [], totalSalario: 0, count: 0 });
        }

        const areaData = mapaAreas.get(emp.area);
        areaData.empleados.push(emp.nombre);
        areaData.totalSalario += emp.salario;
        areaData.count += 1;
    }

    const resultado = {};

    for (let [area, data] of mapaAreas) {
        resultado[area] = {
            empleados: data.empleados,
            promedio: data.totalSalario / data.count
        };
    }

    return resultado;
}

const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];

console.log(gestionarEmpleados(listaEmpleados));
