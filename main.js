let cantidad = document.getElementById("cantidad");
let generar = document.getElementById("generar");
let ordenar = document.getElementById("ordenar");
let barras = document.getElementById("barras");
let algoritmo = document.getElementById("algoritmo");
let comparaciones = document.getElementById("comparaciones");
let intercambios = document.getElementById("intercambios");
let velocidad = document.getElementById("velocidad");
let reiniciar = document.getElementById("reiniciar");

let numeros = [];

function generarNumeros(cantidad) {

    let array = [];

    for (let i = 0; i < cantidad; i++) {
        let numero = Math.floor(Math.random() * 91) + 10;
        array.push(numero);
    }

    return array;
}

function dibujarBarras(numeros) {

    barras.replaceChildren();

    for (let numero of numeros) {

        let barra = document.createElement("div");

        barra.classList.add("barra");
        barra.style.height = numero + "%";
        barra.textContent = numero;

        barras.appendChild(barra);
    }
}

generar.addEventListener("click", function () {

    let numeroCantidad = Number(cantidad.value);

    if (!Number.isInteger(numeroCantidad) ||
        numeroCantidad < 5 || numeroCantidad > 30) {

        alert("Introduce una cantidad entre 5 y 30.");
        return;
    }

    numeros = generarNumeros(numeroCantidad);

    dibujarBarras(numeros);

    comparaciones.textContent = 0;
    intercambios.textContent = 0;
});

function esperar(milisegundos) {
    return new Promise(function (resolve) {
        setTimeout(resolve, milisegundos);
    });
}

numeros = generarNumeros(10);
dibujarBarras(numeros);

async function mostrarPaso(numeros, totalComparaciones,totalIntercambios, posicion1, posicion2, clase) {

    dibujarBarras(numeros);

    comparaciones.textContent = totalComparaciones;
    intercambios.textContent = totalIntercambios;

    barras.children[posicion1].classList.add(clase);
    barras.children[posicion2].classList.add(clase);

    await esperar(Number(velocidad.value));
}

ordenar.addEventListener("click", async function () {

    ordenar.disabled = true;
    generar.disabled = true;
    algoritmo.disabled = true;

    let copia = [...numeros];
    let resultado;

    if (algoritmo.value === "burbuja") {
    resultado = await ordenarBurbuja(copia, mostrarPaso);

} else if (algoritmo.value === "seleccion") {
    resultado = await ordenarSeleccion(copia, mostrarPaso);

} else if (algoritmo.value === "insercion") {
    resultado = await ordenarInsercion(copia, mostrarPaso);
}

    dibujarBarras(resultado.numeros);

    for (let barra of barras.children) {
        barra.classList.add("ordenada");
    }

    ordenar.disabled = false;
    generar.disabled = false;
    algoritmo.disabled = false;
});

reiniciar.addEventListener("click", function () {

    dibujarBarras(numeros);

    comparaciones.textContent = 0;
    intercambios.textContent = 0;

});