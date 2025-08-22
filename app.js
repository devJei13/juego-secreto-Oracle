let numeroSecreto =0;
let intentos = 0;
let numeroMaximo = 10;
let numeroSorteado = [];

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroAleatorio() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if (numeroSorteado.length == numeroMaximo) {
        asignarTextoElemento('p', 'Todos los numeros han sido sorteados, reinicia el juego para volver a jugar.');
    } else {
        if (numeroSorteado.includes(numeroGenerado)) {
            return generarNumeroAleatorio();
        } else {
            numeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value); 
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Felicidades! Has adivinado el numero secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // Si el numero no es correcto, se indica si es mayor o menor
        if (numeroUsuario < numeroSecreto) {
            asignarTextoElemento('p', 'El numero secreto es mayor.');
        } else {
            asignarTextoElemento('p', 'el numero secreto es menor.');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
    }

function reiniciarJuego() {
    condicionesIniciales();
    limpiarCaja();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego numero secreto');
    asignarTextoElemento('p', `Adivina el numero secreto entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroAleatorio();
    intentos = 1;
}
condicionesIniciales();