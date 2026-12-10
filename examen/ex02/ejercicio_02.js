/* EJERCICIO 2 - DESARROLLA UN SCRIPT QUE MUESTRE UN MENÚ CON LAS SIGUIENTES OPCIONES
        1) MOSTRAR UN MENSAJE DE BIENVENIDA
        2) MOSTRAR EL RESULTADO DE SUMAR 2 NÚMEROS INTRODUCIDOS POR TECLADO
        3) PEDIR 2 NÚMEROS Y MOSTRAR LA MEDIA
        4) SALIR

    NOTA: EL MENÚ EJECUTARÁ SEGUIDO HASTA PULSAR UN 4 Y DARÁ ERROR SI SE PULSA CUALQUIER OTRO CARÁCTER QUE NO ESTÉ EN EL INTERVALO 1-4
    ADEMÁS, CADA UNA DE LAS 3 OPCIONES DEBE IR EM UNA FUNCIÓN
*/

"use strict";

const prompt=require("prompt-sync")();
let opcion=0;

function mensaje(){
    return "Bienvenido";
}

function suma(){
    let a=parseInt(prompt("INTRODUCE UN NÚMERO: "));
    let b=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
    
    if(!isNaN(a)&&!isNaN(b)){
        return a+b;
    } else{
        return "ERROR. DATOS INTRODUCIDOS NO VÁLIDOS";
    }
}

function media(){
    let a=parseInt(prompt("INTRODUCE UN NÚMERO: "));
    let b=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
    
    if(!isNaN(a)&&!isNaN(b)&&(a>0)&&(b>0)){
        return (a+b)/2;
    } else{
        return "ERROR. DATOS INTRODUCIDOS NO VÁLIDOS";
    }
}

for(let x=0;opcion!=4;x++){
    opcion=parseInt(prompt("¿QUÉ OPCIÓN ESCOGES? (1-BIENVENIDA, 2-SUMAR DOS NÚMEROS, 3-MEDIA DE DOS NÚMEROS,4-SALIR): "));
    switch(opcion){
        case 1:
            console.log(mensaje());
            break;
        case 2:
            console.log(suma());
            break;
        case 3:
            console.log(media());
            break;
        case 4:
            break;
        default:
            console.log("ERROR. OPCIÓN NO VÁLIDA");
            break;
    }
}