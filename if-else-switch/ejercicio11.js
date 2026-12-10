/*

EJERCICIO 11 - CREAR UN PROGRAMA QUE PERMITA QUE UNA CONTRASEÑA ES CORRECTA O NO.
INTRODUCIR POR TECLADO UNA CLAVE. TIENE 3 INTENTOS PARA PODER ESCRIBIR LA CONTRASEÑA.
AL ÚLTIMO INTENTO FALLIDO - MENSAJE DE ERROR + SALIR DEL PROGRAMA

*/


// OPCIÓN MÁS CORRECTA 

"use strict";

const prompt=require("prompt-sync")();
let correcta="hola";
let clave=prompt("Introduce la constraseña: ");


if(clave===correcta){
    console.log("La contraseña es correcta.");
}
else{
    clave=prompt("Introduce la constraseña: ");
    if(clave===correcta){
        console.log("La contraseña es correcta.");
    }
    else{
        clave=prompt("Introduce la constraseña: ");
        if(clave===correcta){
            console.log("La contraseña es correcta.");
        }
        else{
            console.log("La contraseña es incorrecta.");
        }
    }
}


/*
// OPCION 1

"use strict";

const prompt=require("prompt-sync")();
let correcta="hola";
let clave=prompt("Introduce la constraseña: ");
let intento=0;


if(clave!=correcta){
    clave=prompt("Introduce la constraseña: ");
    intento=intento+1;

    if(clave!=correcta){
        clave=prompt("Introduce la constraseña: ");
        intento=intento+1;
    }
    if(clave!=correcta){
        intento=intento+1;
    }
}

switch(intento){
    case 0:
    case 1:
    case 2:
        console.log("La contraseña es correcta.");
        break;
    default:
        console.log("La contraseña es incorrecta.");
        break;
}



// OPCIÓN 2

"use strict"

let password="hola";
let key=prompt("Introduce la constraseña: ");
let correct;


if(key===password){
    correct=true;
}
else{
    key=prompt("Introduce la constraseña: ");
    if(key===password){
        correct=true;
    }
    else{
        key=prompt("Introduce la constraseña: ");
        if(key===password){
            correct=true;
        }
    }
}

switch(correct){
    case true:
        console.log("La contraseña es correcta.");
        break;
    default:
        console.log("La contraseña es incorrecta.");
        break;
}
*/