//let numeroSecreto = Math.floor(Math.random() * 10) + 1;
//let numeroUsuario = 0;
//let intentos = 5;
//let maxIntentos = 5;

//while (numeroUsuario != numeroSecreto && intentos > 0) {
//    numeroUsuario = prompt(`Adivina el numero secreto entre 1 y 10. Te quedan ${intentos} intentos:`);
//    if (numeroUsuario == numeroSecreto) {
  //      alert(`Felicidades! Adivinaste, el numero secreto es: ${ numeroUsuario }.lo hiciste en ${ intentos } ${intentos == 1   ? 'vez': 'veces'}`);
//    } else {
//        intentos--;
//        if (intentos > 0) {
//            alert(`Numero incorrecto. Te quedan ${intentos} intentos.`);
//        } else {
//            alert(`Lo siento, has perdido. El numero secreto era ${numeroSecreto}.`);
//        }
//    }
//}


let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let numeroUsuario = 0;
let intentos = 1;
let maxIntentos = 5;

while (numeroUsuario != numeroSecreto) {
    numeroUsuario = prompt('escribe un numero entre 1 y 10');

    console.log(numeroUsuario);

    if (numeroUsuario == numeroSecreto) {
        alert(`acertaste, el numero es: ${numeroUsuario}. Lo hiciste en ${intentos} ${intentos == 1 ? 'intento' : 'intentos'}`)
    } else {
        if (numeroUsuario > numeroSecreto) {
            alert('el numero secreto es menor');
        } else {
            alert('el numero secreto es mayor');
        }
        intentos ++;

        if (intentos > maxIntentos) {
            alert(`perdiste, el numero secreto era ${maxIntentos} intentos`);
            break;
        }

        //if (intentos == 0) {
        //    alert(`perdiste, el numero secreto era ${numeroSecreto}`);
        //    break;
        //}
        alert('numero incorrecto, intentalo de nuevo');

    }
}
