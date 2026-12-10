/*
EJERCICIO 7 - PROGRAMAR UN "TOUPPERCASE()" SIN UTILIZARLO. PASAR DE MINÚSCULAS A MAYÚSCULAS SIN UTILIZAR ESA FUNCIÓN.
              TENER EN CUENTA QUE LAS POSICIONES DE DIFERENCIA QUE HAY DE UNA LETRA MAYÚSCULA A MINÚSCULA EN EL CÓDIGO ASCII
              SON 32 POSICIONES.
              POR LO QUE SI SE DETECTA UNA MINÚSCULA, RESTAR 32 PARA TRANSFORMARLO A MAYÚSCULA.
*/

"use strict";

const prompt=require("prompt-sync")();
let frase=prompt("Introduce una frase: ");
let longitud=frase.length;
let ascii=0;
let cambio="";

function converMayus(frase){
    for(let x=0;x<longitud;x++){
        ascii=frase.charCodeAt(x);      // GUARDAR LOS DATOS PARA OBTENER EL CÓDIGO ASCII DE LA LETRA

        if((ascii<=122)&&(ascii>=97)){    // SE CUMPLE CUANDO ES UNA LETRA MINÚSCULA
            ascii=ascii-32;
            cambio=cambio+String.fromCharCode(ascii);
        }
        else{       // SI DETECTA LA LETRA MAYÚSCULA, LA DEJA IGUAL
            cambio=cambio+frase[x];
        }
    }
}

converMayus(frase);
console.log("Original: "+frase);
console.log("Todo mayúsculas: "+cambio);
