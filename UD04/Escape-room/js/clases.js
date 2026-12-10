// CLASES DE LA SALA 3

// CLASE PADRE
export class Cerradura {
    #codigo;                      // propiedad PRIVADA: solo se puede usar dentro de la clase
    static totalCreadas = 0;      // propiedad ESTÁTICA: pertenece a la clase, no a los objetos

    constructor(codigo) {
        this.#codigo = codigo;    // guardamos el código en la propiedad privada
        Cerradura.totalCreadas++; // suma 1 cada vez que se crea una cerradura
    }

    // MÉTODO PRIVADO: quita los espacios del texto
    #limpiar(texto) {
        return texto.trim();
    }

    // Comprueba si el intento es igual al código
    probar(intento) {
        return this.#limpiar(intento) === this.#codigo;
    }

    // MÉTODO ESTÁTICO: se llama con Cerradura.cuantasCreadas()
    static cuantasCreadas() {
        return Cerradura.totalCreadas;
    }
}

// CLASE HIJA: hereda de Cerradura con "extends"
export class CerraduraDoble extends Cerradura {
    #segundoCodigo;               // propiedad privada propia de la clase hija

    constructor(codigo1, codigo2) {
        super(codigo1);           // llama al constructor de la clase padre
        this.#segundoCodigo = codigo2;
    }

    // Comprueba los dos códigos: el primero con el método heredado "probar"
    probarDoble(intento1, intento2) {
        return this.probar(intento1) && intento2.trim() === this.#segundoCodigo;
    }
}