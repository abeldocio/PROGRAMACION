/*
EJERCICIO 13 - PROGRAMA QUE PERMITA INTRODUCIR 1 PALABRA DE 5 LETRAS MÁXIMO
GUARDAR LA CADENA, Y LO QUE SE VA A HACER CON ESA CADENA ES INVERTIRLA Y GUARDARLA EN OTRA VARIABLE
UNA VEZ GUARDADA, MOSTRAR LA PALABRA ORIGINAL Y LA PALABRA INVERSA
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("Introduce la una palabra (máx 5 letras): ");
let longitud=cadena.length;
let cadena_inversa="";

if(longitud<6){
    if(longitud===5){
            cadena_inversa=cadena[4]+cadena[3]+cadena[2]+cadena[1]+cadena[0];
    }
    else{
        if(longitud===4){
            cadena_inversa=cadena[3]+cadena[2]+cadena[1]+cadena[0];
        }
        else{
            if(longitud===3){
                cadena_inversa=cadena[2]+cadena[1]+cadena[0];
            }
            else{
                if(longitud===2){
                    cadena_inversa=cadena[1]+cadena[0];
                }
                else{
                    cadena_inversa=cadena;
                }
            }
        }
    }

    console.log("Original: "+cadena);
    console.log("Inversa: "+cadena_inversa);
}
else{
    console.log("Error. Palabra no válida. Tiene que ser máximo de 5 letras.");
}

/*
// OPCION 2

const prompt=require("prompt-sync")();
let cadena=prompt("Introduce la una palabra (máx 5 letras): ");
let longitud=cadena.length;
const soloLetras= /[A-Za-z]/;
let cadena_inversa="";


if((longitud<6)&&(longitud>0)){
    switch(longitud){
        case 1:
            cadena_inversa=cadena[0];
            break;
        case 2:
            cadena_inversa=cadena[1]+cadena[0];
            break;
        case 3:
            cadena_inversa=cadena[2]+cadena[1]+cadena[0];
            break;
        case 4:
            cadena_inversa=cadena[3]+cadena[2]+cadena[1]+cadena[0];
            break;
        default:
            cadena_inversa=cadena[4]+cadena[3]+cadena[2]+cadena[1]+cadena[0];
            break;
    }
    console.log("Original: "+cadena);
    console.log("Invertida: "+cadena_inversa);
}
else{
    console.log("Error. Palabra no válida. Tiene que ser máximo de 5 letras.");
}
*/