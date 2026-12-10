/*
EJERCICIO 3
    A) PEDIR 2 NÚMEROS Y QUE ME PIDA DE ESE RANGO CUALES SON PARES E IMPARES¡        

            EJEMPLO: [2,5] - 2 PAR      4 PAR
                             3 IMPAR    5 IMPAR

    B) QUE AÑADA AL TERMINAR DOS FRASES:
        "SE HAN INTRODUCIDO X Nº PARES"
        "SE HAN INTRODUCIDO Y Nº IMPARES"
*/


"use strict";

const prompt=require("prompt-sync")();
let n1=parseInt(prompt("Introduce un número: "));
let n2=parseInt(prompt("Introduce un segundo número: "));
let par=0;
let impar=0;

if(n1===n2){
    console.log("ERROR. Los números son iguales. Por lo que se realizarán 0 ejecuciones");
}
else{
    if(n1<n2){
        for(let x=n1;x<=n2;x++){
            if(x%2==0){
                console.log(x+" es un número par");
                par=par+1;
            }
            else{
                console.log(x+" es un número impar");
                impar=impar+1;
            }
        }
    }
    else{
        for(let x=n1;x>=n2;x--){
            if(x%2==0){
                console.log(x+" es un número par");
                par=par+1;
            }
            else{
                console.log(x+" es un número impar");
                impar=impar+1;
            }
        }
    }

    console.log("Se han introducido "+par+" nº par/es");
    console.log("Se han introducido "+impar+" nº impar/es");
}
