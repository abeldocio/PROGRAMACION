/*
EJERCICIO 8 - GENERAR UNA FUNCIÓN QUE PERMITA CALCULAR LA LETRA DEL DNI
              LA LETRA DEL DNI ES UN ALGORITMO (ESQUEMA PARA OBTENER UN RESULTADO
              
              EJEMPLO:  DNI - 12345678
                        SE HACE: 12345678/23= RESTO
*/

"use strict";

const prompt=require("prompt-sync")();
let dni=parseInt(prompt("Introduzca tu DNI (sin letra): "));
let longitud=dni.toString().length;
let resto;

function letraDNI(dni){
    const letras="TRWAGMYFPDXBNJZSQVHLCK";
    resto=dni%23;
    return letras[resto];
}

if(longitud==8)
{
    console.log(letraDNI(dni));
}
else{
    console.log("ERROR. Datos introducidos erróneos.");
}