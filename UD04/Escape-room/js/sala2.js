// SALA 2

// Elementos de la página
const mensaje = document.getElementById("mensaje");
const textoPistas = document.getElementById("pistas");
const btnPista = document.getElementById("btn-pista");
const btnComprobar = document.getElementById("btn-comprobar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSiguiente = document.getElementById("btn-siguiente");
const inputCodigo = document.getElementById("codigo");


// MAP: número de pista -> texto de la pista
const pistas = new Map([
    [1, "La primera cifra es 3"],
    [2, "La segunda cifra es 7"],
    [3, "La tercera cifra es 5"]
]);

// SET: pistas ya encontradas (sin repetir)
const encontradas = new Set();

// Código correcto
const codigoCorrecto = ["3", "7", "5"];


// Botón "Buscar pista"
btnPista.addEventListener("click", function () {
    // Array.from: convierte las claves del Map en array
    const numeros = Array.from(pistas.keys());

    // MÉTODO 1 find: busca la primera pista no encontrada
    const siguiente = numeros.find(function (n) {
        return !encontradas.has(n);
    });

    if (siguiente === undefined) {
        mensaje.textContent = "Ya has encontrado todas las pistas.";
        return;
    }

    encontradas.add(siguiente); // guardamos en el Set 

    // MÉTODO 2 map: convierte números en textos de pista
    // SPREAD: [...encontradas] convierte el Set en array
    const textos = [...encontradas].map(function (n) {
        return pistas.get(n);
    });

     // MÉTODO 3 join: une los textos en uno solo
    textoPistas.textContent = textos.join(" | ");
});

// Botón "Comprobar"
btnComprobar.addEventListener("click", function () {
    // SPREAD: separa el texto "375" en ["3","7","5"]
    const intento = [...inputCodigo.value];

    // DESESTRUCTURACIÓN: sacamos las 3 cifras en variables
    const [a, b, c] = intento;

// MÉTODO 4 every: comprueba que todas las cifras coinciden 
    const correcto = intento.length === 3 &&
        [a, b, c].every(function (cifra, i) {
            return cifra === codigoCorrecto[i];
        });

    if (correcto) {
        mensaje.textContent = "¡Puerta abierta! Puedes ir a la Sala 3.";
        btnSiguiente.disabled = false;
    } else {
        mensaje.textContent = "Código incorrecto.";
    }
});

// Recargar sala
btnReiniciar.addEventListener("click", function () {
    window.location.reload();
});

// Ir a sala 3
btnSiguiente.addEventListener("click", function () {
    window.location.href = "sala3.html";
});

