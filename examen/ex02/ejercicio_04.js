/* EJERCICIO 4 - CREA UNA FUNCIÓN QUE RECIBA UNA CADENA Y MUESTRE POR PANTALLA EL Nº DE VOCALES QUE TIENE,
                SU LONGITUD, Y LA PROPIA CADENA TRANSFORMADA EN MAYÚSCULAS
*/

"use strict";
const prompt=require("prompt-sync")();

let cadena=prompt("INTRODUCE UNA PALABRA: ");

function mostrarPantalla(texto){
    let vocal=0;
    let longitud=texto.length;
    let transfor=texto.toUpperCase();

    for(let x=0;x<texto.length;x++){
        if((transfor[x]=="A")||(transfor[x]=="E")||(transfor[x]=="I")||(transfor[x]=="O")||(transfor[x]=="U")){
            vocal++;
        }
    }

    console.log("VOCALES",vocal);
    console.log("LONGITUD",longitud);
    console.log("EN MAYÚSCULA",transfor);
}

if(cadena.length>0){
    mostrarPantalla(cadena);
} else{
    console.log("ERROR. NO SE HA INTRODUCIDO DATOS");
}