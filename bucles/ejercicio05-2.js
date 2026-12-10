/*
EJERCICIO 5 - LOGIN DE USUARIO. PEDIR HASTA 3 VECES UNA CONTRASEÑA  - UTILIZAR FUNCTIONS
    SI ACIERTA - BIENVENIDO
    SI FALLA - INTENTAS. EN EL TERCER ERROR SALE DEL PROGRAMA

EN ESTA VERSIÓN SE INTRODUCE EL FOR DENTRO DE LA FUNCIÓN
*/

"use strict";

const prompt=require("prompt-sync")();
let correct="1234";
let acceso=false;
let usuario=prompt("Introduce su usuario: ");
let contrasenya=prompt("Introduce su contraseña: ");


function comprobar(contrasenya){
    for(let x=0;x<3;x++){
        if(contrasenya===correct){
            console.log("Bienvenido");
            acceso=true;
            break;
        }
        else{
            console.log("Contraseña incorrecta. Inténtalo de nuevo\n");
            contrasenya=prompt("Introduce su contraseña: ");
        }
    }
}
    
comprobar(contrasenya)

if(acceso===false){
    console.log("ERROR. HAS AGOTADO LOS TRES INTENTOS.");
}