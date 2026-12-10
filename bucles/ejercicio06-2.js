/*
EJERCICIO 6 - PROGRAMA EN EL QUE SE TIENE QUE INVERTIR CUALQUIER STRING, MANTENIENDO EL ORIGINAL - UTILIZAR FUNCTIONS
    EJEMPLO:
        "STRING"    -   LA INVERSA DE "STRING" ES "GNIRTS"
        
EN ESTA VERSIÓN SE INTRODUCE EL FOR DENTRO DE LA FUNCIÓN
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("Introduce una palabra: ");
let inversa="";
let longitud=cadena.length;

function invertir(letra){
    for(let x=longitud-1;x>=0;x--){
        inversa=inversa+letra[x];
    }
}

invertir(cadena);
console.log("La inversa de",cadena,"es",inversa);