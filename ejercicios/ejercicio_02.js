/*
EJERCICIO 02 - FUNCIÓN QUE RECIBA UN STRING DE CUALQUIER TIPO Y CONVIERTA LA 1ERA LETRA DE CADA PALABRA EN MAYÚSCULA
            EJEMPLO:
                A)  la clase dE prOgRamacioN -> input / entrada
                    La Clase DE PrOgRamacioN -> output / salida
                    "SOLO CAMBIAR LA PRIMERA LETRA DE CADA PALABRA"

                B)  La Clase De Programacion -> output / salida
                    "CAMBIAR TODAS LAS LETRAS A MINÚSCULAS EXCEPTO LA PRIMERA LETRA DE CADA PALABRA QUE HA DE ESTAR EN MAYÚSCULA"
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UN TEXTO: ");
let minuscula="abcdefghijklmnñopqrstuvwxyz";
let mayuscula="ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

// OPCIÓN A - SOLO MODIFICAR PRIMERA LETRA DE CADA PALABRA
function changeFirstMayusA(texto){
    let cambio="";
    let primeraletra=true;
    let control=false;

    for(let x=0;x<texto.length;x++){
        control=false;

        if(texto[x]==" "){
            primeraletra=true;
            cambio=cambio+texto[x];
        } else{
            if(primeraletra){
                for(let y=0;y<minuscula.length;y++){
                    if(texto[x]==minuscula[y]){
                        cambio=cambio+mayuscula[y];
                        control=true;
                        break;
                    }
                }
                if(!control){
                    cambio=cambio+texto[x];
                }
                primeraletra=false;
            } else{
                cambio=cambio+texto[x];
            }
        }
    }
    console.log("CASO A:",cambio);
}


// OPCIÓN B - MODIFICAR PRIMERA LETRA DE CADA PALABRA A MAYÚSCULA Y LO DEMÁS EN MINÚSCULA
function changeFirstMayusB(texto){
    let cambio="";
    let primeraletra=true;
    let control=false;

    for(let x=0;x<texto.length;x++){
        control=false;

        if(texto[x]==" "){
            primeraletra=true;
            cambio=cambio+texto[x];
        } else{
            if(primeraletra){
                for(let y=0;y<minuscula.length;y++){
                    if(texto[x]==minuscula[y]){
                        cambio=cambio+mayuscula[y];
                        control=true;
                        break;
                    }
                }
                if(!control){
                    cambio=cambio+texto[x];
                }
                primeraletra=false;
            } else{
                for(let y=0;y<mayuscula.length;y++){
                    if(texto[x]==mayuscula[y]){
                        cambio=cambio+minuscula[y];
                        control=true;
                        break;
                    }
                }
                if(!control){
                    cambio=cambio+texto[x];
                }
            }
        }
    }
    console.log("CASO B:",cambio);
}


if(cadena.length>0){
    changeFirstMayusA(cadena);
    changeFirstMayusB(cadena);
} else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGUNA CADENA");
}