/*
EJERCICIO 08 - PROGRAMA QUE SE INTRODUZCA UN NÚMERO POR TECLADO Y EVALUARLO.
VÁLIDO: 1-7 (LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO Y DOMINGO)
SI INTRODUCE -5 (ERROR), 12 (NÚMERO INCORRECTO)
*/

"use strict";

const prompt=require("prompt-sync")();
let numero=prompt("Introduce un número (1-7): ");

numero=parseInt(numero);

if(numero>=0){
    switch(numero){
        case 1:
            console.log("Lunes");
            break;
        case 2:
            console.log("Martes");
            break;
        case 3:
            console.log("Miércoles");
            break;
        case 4:
            console.log("Jueves");
            break;
        case 5:
            console.log("Viernes");
            break;
        case 6:
            console.log("Sábado");
            break;
        case 7:
            console.log("Domingo");
            break;
        default:
            console.log("Número incorrecto");
            break;
    }
}
else{
    console.log("Error");
}