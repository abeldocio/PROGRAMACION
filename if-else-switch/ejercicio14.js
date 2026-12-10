/*
EJERCICIO 14 - PROGRAMA QUE PERMITA INTRODUCIR 1 PALABRA DE 4 LETRAS MÁXIMO
GUARDAR LA CADENA, Y LO QUE SE VA A HACER CON ESA CADENA ES VER SI ES UNA PALABRA PALINDROMO O NO
PALINDROMO ES UNA PALABRA QUE SE LEE IGUAL DEL DERECHO QUE DEL REVES

EJEMPLO SI:                     EJEMPLO NO:
cadena1=Ana                     cadena1=Robo
palindromo=ana                  palindromo=obor
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("Introduce la una palabra (máx 4 letras): ");
let longitud=cadena.length;
let palindromo="";
let palindromo2="";
let cadena2=cadena.toLowerCase(cadena);

if((longitud<5)&&(longitud>0)){
    if(longitud===4){
        palindromo=cadena[3]+cadena[2]+cadena[1]+cadena[0];
    }
    else{
        if(longitud===3){
            palindromo=cadena[2]+cadena[1]+cadena[0];
        }
        else{
            if(longitud===2){
                palindromo=cadena[1]+cadena[0];
            }
            else{
                palindromo=cadena;
            }
        }
    }

    palindromo2=palindromo.toLowerCase(palindromo);

    if(cadena2===palindromo2){
        console.log("Es PALINDROMO");
    }
    else{
        console.log("No PALINDROMO");
    }
}
else{
    console.log("Error. Palabra no válida. Tiene que ser máximo de 4 letras.");
}