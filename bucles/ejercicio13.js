/*
EJERCICIO 13 - HACER UN CUADRADO PIDIENDO DE CUANTOS LADOS QUIERE, PERO ESTA VEZ EL CUADRADO HA DE ESTAR VACÍO
                PEDIR AL USUARIO QUE CARACTER QUIERE QUE SE PINTE DENTRO DEL CUADRADO
*/

"use strict";

const prompt=require("prompt-sync")();
let cuadrado=parseInt(prompt("¿DE QUÉ TAMAÑO QUIERES EL CUADRADO?: "));
let caracter="";

function createBOX(lado,caracter){
    let resultado="";

    for(let x=0;x<lado;x++){            // PARA FILAS
        for(let y=0;y<lado;y++){        // PARA COLUMNAS
            // BORDES: VERIFICAR SI NOS ENCONTRAMOS EN LA PRIMERA/ÚLTIMA FILA O PRIMERA/ÚLTIMA COLUMNA
            if((x==0)||(x==lado-1)||(y==0)||(y==lado-1)){
                resultado=resultado+"- ";
            }
            else{
                resultado=resultado+caracter+" ";
            }
        }
        resultado=resultado+"\n";       // SALTO DE LÍNEA PARA IMPRIMIR LAS SIGUIENTES FILAS
    }
    return resultado;
}

if(!isNaN(cuadrado)&&(cuadrado>0)){
    caracter=prompt("\nINTRODUCE UN CARACTER (DENTRO CUADRADO): ");
    
    if(caracter.length==1){
        let box=createBOX(cuadrado,caracter);
        console.log(box);
    }
    else{
        console.log("\nERROR. Solo introducir un caracter.");
    }
}
else{
    console.log("\nERROR. Dato introducido no válido. Solo números positivos y mayor que 0.");
}