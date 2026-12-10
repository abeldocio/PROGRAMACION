// EJERCICIO 3 - IMPLEMENTA LAS SIGUIENTES FUNCIONES

// APARTADO A - RECIBE CINCO NÚMEROS COMO PARÁMETROS, RETORNA EL PROMEDIO DE LOS CINCO NÚMEROS

"use strict";
const prompt=require("prompt-sync")();

let n1=parseInt(prompt("INTRODUCE UN PRIMER NÚMERO: "));
let n2=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
let n3=parseInt(prompt("INTRODUCE UN TERCER NÚMERO: "));
let n4=parseInt(prompt("INTRODUCE UN CUARTO NÚMERO: "));
let n5=parseInt(prompt("INTRODUCE UN QUINTO NÚMERO: "));

function calcularPromedio(a,b,c,d,e){
    let resultado=(a+b+c+d+e)/5
    return resultado;
}

if(!isNaN(n1)&&!isNaN(n2)&&!isNaN(n3)&&!isNaN(n4)&&!isNaN(n5)){
    console.log(calcularPromedio(n1,n2,n3,n4,n5));
} else{
    console.log("ERROR. DATOS INTRODUCIDOS INCORRECTO.");
}
