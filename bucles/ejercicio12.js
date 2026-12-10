/*
EJERCICIO 12 - HACER UN CUADRADO PIDIENDO DE CUANTOS LADOS QUIERE, PERO ESTA VEZ EL CUADRADO HA DE ESTAR VACÍO
            EJEMPLO: 4 LADOS
                - - - -
                -     -
                -     -
                - - - -
*/

"use strict";

const prompt=require("prompt-sync")();
let cuadrado=parseInt(prompt("¿DE QUÉ TAMAÑO QUIERES EL CUADRADO?: "));

function createBOX(lado){
    let resultado="";

    for(let x=0;x<lado;x++){         // PARA FILAS
        for(let y=0;y<lado;y++){     // PARA COLUMNAS
            // BORDES: COMPROBAR SI SE ENCUENTRA EN LA PRIMERA/ÚLTIMA FILA O PRIMERA/ÚLTIMA COLUMNA
            if((x==0)||(x==lado-1)||(y==0)||(y==lado-1)){
                resultado=resultado+"- ";
            }
            else{
                resultado=resultado+"  ";
            }
        }
        resultado=resultado+"\n";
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