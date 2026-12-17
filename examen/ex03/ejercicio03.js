/*
EJERCICIO 03 -  IMPLEMENTA UNA FUNCIÓN comprimirCadena(texto) QUE RECIBA UNA CADENA DE TEXTO
                DEVUELVA UNA VERSIÓN COMPRIMIDA CONTANDO LAS REPETICIONES CONSECUTIVAS DE CADA CARÁCTER
                    - RECORRE LA CADENA CONTANDO CUANTAS VECES SEGUIDAS APARECE CADA CARÁCTER
                    - EN EL RESULTADO, CADA GRUPO DE CARACTERES IGUALES SE REPRESENTARÁ COMO <CARACTER><CANTIDAD> (PEJM: "AAA" PASA A SER A3)
                      SALVO QUE EL CARÁCTER SOLO APAREZCA UNA VEZ, QUE NO DEBE HACER NADA
                    - SI LA CADENA ESTÁ VACÍA, EL RESULTADO ES VACÍO
*/
"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA CADENA: ");

function comprimirCadena(texto){
    let resultado="";
    let contador=1; //PARA CONTAR CUANTAS VECES SE REPITE UNA PALABRA
    for(let x=0;x<texto.length;x++){
        if(texto[x]==texto[x+1]){
            contador++;
        }else{
            resultado=resultado+texto[x];
            if(contador>1){
                resultado=resultado+contador
            }
            contador=1;
        }
    }

    console.log("ORIGINAL:",texto);
    console.log("COMPRIMIDA:",resultado);
}

comprimirCadena(cadena);