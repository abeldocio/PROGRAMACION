/*
EJERCICIO 10 - PROGRAMA DEL EJERCICIO 8
AGRUPAR EN 2 GRUPOS
1,2,3,4,5 - DIAS LABORABLE
6,7 - FIN DE SEMANA
*/

"use strict";

const prompt=require("prompt-sync")();
let numero=prompt("Introduce un número (1-7): ");

numero=parseInt(numero);

if(numero>=0){
    switch(numero){
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            console.log("Día laborable");
            break;
        case 6:
        case 7:
            console.log("Fin de semana");
            break;
        default:
            console.log("Número incorrecto");
            break;
    }
}
else{
    console.log("Error");
}