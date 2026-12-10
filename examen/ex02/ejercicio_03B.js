// EJERCICIO 3 - IMPLEMENTA LAS SIGUIENTES FUNCIONES

/* APARTADO B - RECIBE 2 CADENAS DE TEXTO, RETORNA UN TEXTO CONCATENADO CON CADA PALABRA SEPARADA POR UN ESPACIO
                SI NO SE PASA NINGÚN TEXTO, RETORNA EL MENSAJE "NO SE PROPORCIONARON TEXTOS"*/

"use strict";
const prompt=require("prompt-sync")();

let cadena1=prompt("INTRODUCE UN TEXTO: ");
let cadena2=prompt("INTRODUCE OTRO TEXTO: ");

function concatenarTextos(a,b){
    if((a.length>0)&&(a!=" ")&&(b.length>0)&&(b!=" ")){
        let resultado=a+" "+b
        return resultado;
    } else{
        return "No se proporcionaron textos";
    }
}

console.log(concatenarTextos(cadena1,cadena2));