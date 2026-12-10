/*
EJERCICIO 11 - HACER UN CUADRADO PIDIENDO DE CUANTOS LADOS QUIERE
            EJEMPLO: 4      * * * *
                            * * * *
                            * * * *
                            * * * *
*/

"use strict";

const prompt=require("prompt-sync")();
let cuadrado=parseInt(prompt("¿DE QUÉ TAMAÑO QUIERES EL CUADRADO?: "));

function createBOX(lado){
    let resultado="";

    for(let x=0;x<lado;x++){        //  PARA FILAS
        for(let y=0;y<lado;y++){    // PARA COLUMNAS
            resultado=resultado+"* ";
        }
        resultado=resultado+"\n";           // SALTO DE LÍNEA PARA QUE SE PUEDA MOSTRAR LAS DEMÁS FILAS
    }
    return resultado;
}


if((!isNaN(cuadrado))&&(cuadrado>0)){
    let box=createBOX(cuadrado);
    console.log(box);
}
else{
    console.log("\nERROR. Dato introducido no válido. Solo números positivos y mayor que 0.");
}