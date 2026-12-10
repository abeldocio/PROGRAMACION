/* 
EJERCICIO 10 - RECORRER UNA CADENA Y ELIMINAR LOS ESPACIOS

            EJEMPLO:
                    SALIDA  ORIGINAL -> hola clase
                            MODIFICAB -> holaclase
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("Escribe una cadena: ");

function deleteSPACE(caracter){
    let resultado="";
    for(let x=0;x<caracter.length;x++){
        if(caracter[x]!=" "){
            resultado=resultado+caracter[x];
        }
    }
    return resultado;
}

if(cadena.length>0){
    let cadena_modif=deleteSPACE(cadena);
    console.log("Original:",cadena);
    console.log("Modificado:",cadena_modif);
}