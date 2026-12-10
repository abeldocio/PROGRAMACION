/*
EJERCICIO 01 - CREAR UN PROGRAMA DE CALCULADORA CON LAS FUNCIONES
*/

"use strict";

const prompt=require("prompt-sync")();
let opcion=parseInt(prompt("¿QUÉ QUIERES REALIZAR? (1-SUMAR, 2-RESTAR, 3-MULTIPLICAR, 4-DIVIDIR, 5-MODULO, 6-SALIR):"));
let resultado;

// FUNCIONES QUE DISPONE LA CALCULADORA

function sumar(a,b){
    return a+b;
}

function restar(a,b){
    return a-b;
}

function multiplicar(a,b){
    return a*b;
}

function dividir(a,b){
    if(b===0){
        return "ERROR. NO SE PUEDE DIVIDIR ENTRE 0.";
    }
    else{
        return a/b;
    }
}

function modulo(a,b){
    return a%b;
}


// EJECUCIÓN DE LA OPCIÓN ESCOGIDA

if(opcion===6){
    console.log("ADIOS.");
}
else{
    if((opcion>=1)&&(opcion<=5)){
        let a=parseInt(prompt("INSERTA UN NÚMERO (A): "));
        let b=parseInt(prompt("INSERTA UN NÚMERO (B): "));  

        switch(opcion){
            case 1:
                resultado=sumar(a,b);
                break;

            case 2:
                resultado=restar(a,b);
                break;
            
            case 3:
                resultado=multiplicar(a,b);   
                break;

            case 4:
                resultado=dividir(a,b);  
                break;
                
            case 5:
                resultado=modulo(a,b);
                break;
        }
        console.log("EL RESULTADO ES: "+resultado);
    }
    else{
        console.log("ERROR. OPCIÓN INTRODUCIDA NO VÁLIDA.");
    }
}