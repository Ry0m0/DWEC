// SALA 3

// IMPORTAR: traemos las clases desde el módulo clases.js
import { Cerradura, CerraduraDoble } from "./clases.js";

// Guardamos los elementos de la página en variables
const mensaje = document.getElementById("mensaje");            // texto de mensajes
const info = document.getElementById("info");                  // texto de información
const codigo1 = document.getElementById("codigo1");            // primera caja de texto
const codigo2 = document.getElementById("codigo2");            // segunda caja de texto
const btnComprobar = document.getElementById("btn-comprobar"); // botón comprobar
const btnReiniciar = document.getElementById("btn-reiniciar"); // botón reiniciar

// Creamos un objeto de la clase hija con los dos códigos correctos
const puerta = new CerraduraDoble("1234", "5678");

// Mostramos la pista y usamos el método ESTÁTICO (se llama con el nombre de la clase)
info.textContent = "Pista: los códigos son 1234 y 5678. Cerraduras creadas: " + Cerradura.cuantasCreadas();

// Cuando se pulsa "Comprobar"
btnComprobar.addEventListener("click", function () {
    // Llamamos al método de la clase hija con lo que escribió el jugador
    if (puerta.probarDoble(codigo1.value, codigo2.value)) {
        mensaje.textContent = "¡Has escapado! Fin del juego.";
    } else {
        mensaje.textContent = "Códigos incorrectos.";
    }
});

// Recarga la sala actual
btnReiniciar.addEventListener("click", function () {
    window.location.reload();
});