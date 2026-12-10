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


// CLASE HIJA: hereda de Cerradura
export class CerraduraDoble extends Cerradura {
    #segundoCodigo;               // propiedad privada propia 

    constructor(codigo1, codigo2) {
        super(codigo1);           // llama al constructor del padre
        this.#segundoCodigo = codigo2;
    }

    probarDoble(intento1, intento2) {
        return this.probar(intento1) && intento2.trim() === this.#segundoCodigo;
    }
}