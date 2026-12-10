// js/clases.js

// CLASE PADRE 
export class Cerradura {
    #codigo;                      // propiedad PRIVADA
    static totalCreadas = 0;      // propiedad ESTÁTICA

    constructor(codigo) {
        this.#codigo = codigo;
        Cerradura.totalCreadas++; // suma 1 cada vez que se crea una
    }

    // MÉTODO PRIVADO
    #limpiar(texto) {
        return texto.trim();
    }

    probar(intento) {
        return this.#limpiar(intento) === this.#codigo;
    }

    // MÉTODO ESTÁTICO
    static cuantasCreadas() {
        return Cerradura.totalCreadas;
    }
}