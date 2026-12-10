/*
EJERCICIO 6 - PROGRAMA EN EL QUE SE TIENE QUE INVERTIR CUALQUIER STRING, MANTENIENDO EL ORIGINAL - UTILIZAR FUNCTIONS
    EJEMPLO:
        "STRING"    -   LA INVERSA DE "STRING" ES "GNIRTS"
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("Introduce una palabra: ");
let inversa="";
let longitud=cadena.length;

function invertir(letra){
    inversa=letra+inversa;
}

for(let x=0;x<longitud;x++){
    invertir(cadena[x]);
}

console.log("La inversa de "+cadena+" es "+inversa);