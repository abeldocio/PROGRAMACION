/*
EJERCICIO 09 - PROGRAMA QUE PIDA 2 NÚMEROS EN TECLADO 
MOSTRAR 6 OPCIONES:
a-sumar
b-restar
c-multiplicar
d-dividir
e-módulo
f-salir
*/

"use strict";

const prompt=require("prompt-sync")();
let n1=prompt("Introduce un primer número: ");
let n2=prompt("Introduce un segundo número: ");

n1=parseInt(n1);
n2=parseInt(n2);

let opcion=prompt("Selecciona una opción (a-f): ")
opcion=opcion.toLowerCase();
let control=isNaN(opcion);

if(control==true){
    switch(opcion){
        case "a":
            console.log(n1+n2);
            break;
        case "b":
            console.log(n1-n2);
            break;
        case "c":
            console.log(n1*n2);
            break;
        case "d":
            console.log(n1/n2);
            break;
        case "e":
            console.log(n1%n2);
            break;
        case "f":
            break;
        default:
            console.log("Error");
    }
}
else{
    console.log("Error")
}