/*
EJERCICIO 5 - LOGIN DE USUARIO. PEDIR HASTA 3 VECES UNA CONTRASEÑA  - UTILIZAR FUNCTIONS
    SI ACIERTA - BIENVENIDO
    SI FALLA - INTENTAS. EN EL TERCER ERROR SALE DEL PROGRAMA
*/

"use strict";

const prompt=require("prompt-sync")();
let correct="1234";
let contrasenya="";
let acceso=false;
let usuario=prompt("Introduce su usuario: ");
let contador=3;

function comprobar(contrasenya){
    if(contrasenya===correct){
        return true;
    }
    else{
        return false;
    }
}

for(let x=0;x<3;x++){
    contrasenya=prompt("Introduce su contraseña: ");

    if(comprobar(contrasenya)){
        console.log("Bienvenido");
        acceso=true;
        break;
    }
    else{
        contador--;
        console.log("Contraseña incorrecta. Inténtalo de nuevo");
        console.log("Te quedan "+contador+" intentos\n");
    }

    if(contador==0){
        console.log("ERROR. HAS AGOTADO LOS TRES INTENTOS.");
    }
}


