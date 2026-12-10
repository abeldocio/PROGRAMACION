/*
EJERCICIO 1- REALIZAR PROGRAMA QU ERECIBA 2 NUMEROS Y REALICE LAS SIGUIENTES OPERACIONES DESDE UN MENÚ
    A) ORDENAR DE MAYOR A MENOR
    B) MÓDULO DE DIVIDIR UNO ENTRE OTRO
    C) VER SI SON PAR O IMPAR
OJO: QUE SEAN NÚMEROS, LIMITAR LAS OPERACIONES
*/

"use strict";

let prompt=require("prompt-sync")();
let n1=parseInt(prompt("Introduce un número: "));
let n2=parseInt(prompt("Introduce un segundo número: "));

if((isNaN(n1))&&(isNaN(n2))){
    console.log("ERROR. Variable introducida no válida");
}
else{
    let operacion=parseInt(prompt("¿Qué quieres realizar? (1-Ordenar, 2-Módulo, 3-Par o Impar): "));
    
    switch(operacion){
        case 1:
            if(n1==n2){
                console.log(n1+","+n2);
            }
            else if(n1>n2){
                console.log(n1+","+n2);
            }
            else{
                console.log(n2+","+n1);
            }
            break;
        case 2:
            if((n1===0)||(n2===0)){
                console.log("ERROR. No se puede realizar el cálculo");
            }
            else{
                console.log(n1%n2);
            }
            break;
        case 3:
            if(n1%2==0){
                console.log("El numero "+n1+" es PAR.");
            }
            else{
                console.log("El numero "+n1+" es IMPAR.");
            }
            if(n2%2==0){
                console.log("El numero "+n2+" es PAR.");
            }
            else{
                console.log("El numero "+n2+" es IMPAR.");
            }
            break;
        default:
            console.log("ERROR. La opción no es válida");
            break;
    }
}