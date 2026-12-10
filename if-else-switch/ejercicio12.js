/*
EJERCICIO 12 - PROGRAMA QUE PERMITA INTRODUCIR PALABRAS DE 5 LETRAS Y DIGA:
-TOTAL DE CARACTERES
-Nº DE MAYÚSCULAS QUE HAY
-Nº DE MINÚSCULAS QUE HAY
-Nº DE CONSONANTES
-Nº DE VOCALES

SOLO PALABRAS, NO NÚMEROS, NI CARACTERES ESPECIALES.
PERMITIR SOLO A-Z MINÚSCULA Y A-Z MAYÚSCULA
*/

"use strict";

const prompt=require("prompt-sync")();
let palabra=prompt("Introduce la una palabra (5 letras): ");
let longitud=palabra.length;
let minuscula=0;
let mayuscula=0;
let consonante=0;
let vocal=0;
const soloLetras = /[A-Za-z]/;
let palabra2=palabra.toLowerCase(palabra);


if(longitud<6){
    if((soloLetras.test(palabra[0])===true)&&(soloLetras.test(palabra[1])===true)&&(soloLetras.test(palabra[2])===true)&&(soloLetras.test(palabra[3])===true)&&(soloLetras.test(palabra[4])===true)){
        console.log("Palabra tiene: "+longitud+" caracteres.");

        // DETECTAR MINUSCULAS + MAYÚSCULAS

        if(palabra[0]===palabra2[0]){
            minuscula=minuscula+1;
        }
        else{
            mayuscula=mayuscula+1;
        }

        if(palabra[1]===palabra2[1]){
            minuscula=minuscula+1;
        }
        else{
            mayuscula=mayuscula+1;
        }

        if(palabra[2]===palabra2[2]){
            minuscula=minuscula+1;
        }
        else{
            mayuscula=mayuscula+1;
        }

        if(palabra[3]===palabra2[3]){
            minuscula=minuscula+1;
        }
        else{
            mayuscula=mayuscula+1;
        }

        if(palabra[4]===palabra2[4]){
            minuscula=minuscula+1;
        }
        else{
            mayuscula=mayuscula+1;
        }
        console.log("Palabra tiene: "+minuscula+" minúsculas.");
        console.log("Palabra tiene: "+mayuscula+" mayúsculas.");

        // DETECTAR CONSONANTES + VOCALES
        
        if((palabra2[0]==="a")||(palabra2[0]==="e")||(palabra2[0]==="i")||(palabra2[0]==="o")||(palabra2[0]==="u")){
            vocal=vocal+1;
        }
        else{
            consonante=consonante+1;
        }

        if((palabra2[1]==="a")||(palabra2[1]==="e")||(palabra2[1]==="i")||(palabra2[1]==="o")||(palabra2[1]==="u")){
            vocal=vocal+1;
        }
        else{
            consonante=consonante+1;
        }

        if((palabra2[2]==="a")||(palabra2[2]==="e")||(palabra2[2]==="i")||(palabra2[2]==="o")||(palabra2[2]==="u")){
            vocal=vocal+1;
        }
        else{
            consonante=consonante+1;
        }

        if((palabra2[3]==="a")||(palabra2[3]==="e")||(palabra2[3]==="i")||(palabra2[3]==="o")||(palabra2[3]==="u")){
            vocal=vocal+1;
        }
        else{
            consonante=consonante+1;
        }

        if((palabra2[4]==="a")||(palabra2[4]==="e")||(palabra2[4]==="i")||(palabra2[4]==="o")||(palabra2[4]==="u")){
            vocal=vocal+1;
        }
        else{
            consonante=consonante+1;
        }
        console.log("Palabra tiene: "+vocal+" vocales.");
        console.log("Palabra tiene: "+consonante+" consonantes.");
    }
    else{
        console.log("Error. Palabra no válida - Solo letras.");
    }
}
else{
    console.log("Palabra no válida.");
}