/*
EJERCICIO 03 - PROGRAMA DE PEDMITACIÓN,DE UNA PALABRA (DA IGUAL EL NUMERO DE CARACTERES QUE CONTENGA) SE MUESTRE DE VARIAS
MANERAS
MOSTRAR TODAS LAS COMBINACIONES POSIBLES CAMBIANDO LA POSICIÓN DE LOS CARACTERES
    EJEMPLO:    SOL <- ENTRADA
                SLO
                OLS
                OSL
                LOS
                LSO <- SALIDA
*/


"use strict";
const prompt=require("prompt-sync")();
let palabra=prompt("INTRODUCE UNA PALABRA: ");

function generarCombinacion(texto) {
    if(texto.length>1){
        let resultado=[];
        let letra="";
        let permutaciones="";

        for(let x=0; x<texto.length; x++){
            let formar_letras="";
            letra=texto[x];

            for(let y=0; y<texto.length; y++){
                if(x!=y){
                    formar_letras=formar_letras+palatextobra[y];
                }
            }
            permutaciones=generarCombinacion(formar_letras);

            for(let i=0; i<permutaciones.length; i++){
                resultado[resultado.length]=letra+permutaciones[i];
            }

        }
        return resultado;
    }else{
        return texto;
    } 
}

if(cadena.length>0){
    let combinacion=generarCombinacion(palabra);
    console.log("PALABRA ORIGINAL:",palabra);
    console.log("PERMUTACIONES:")
    for(let x=0; x<combinacion.length; x++){
        console.log(x+1,combinacion[x]);
    }
}else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}