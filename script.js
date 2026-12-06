

let pantalla = document.getElementById("pantalla");

let numero1 = 0;
let operador = "";

function numero(n) {
    if (pantalla.value == "0" || pantalla.value == "Error") {
        pantalla.value = n;
    } else {
        pantalla.value += n;
    }
}

function decimal() {
    if (!pantalla.value.includes(".")) {
        pantalla.value += ".";
    }
}

function operar(op) {
    numero1 = Number(pantalla.value);
    operador = op;
    pantalla.value = "0";
}

function resultado() {
    let numero2 = Number(pantalla.value);
    let total = 0;

    if (operador == "+") {
        total = numero1 + numero2;
    }

    if (operador == "-") {
        total = numero1 - numero2;
    }

    if (operador == "*") {
        total = numero1 * numero2;
    }

    if (operador == "/") {
        total = numero1 / numero2;
    }

    if (!Number.isFinite(total)) {
        pantalla.value = "Error";
    } else {
        pantalla.value = total;
    }

    operador = "";
}

function raiz() {
    let numero = Number(pantalla.value);

    if (numero < 0) {
        pantalla.value = "Error";
    } else {
        pantalla.value = Math.sqrt(numero);
    }
}

function limpiar() {
    pantalla.value = "0";
    numero1 = 0;
    operador = "";
}
