/*
EJERCICIO 04 -  IMPLEMENTA UNA FUNCIÓN invertirPalabras(texto) QUE RECIBA UNA CADENA DE TEXTO
                DEVUELVA UNA NUEVA CADENA DONDE CADA PALABRA ESTÉ INVERTIDA
                MANTENIENDO EXACTAMENTE EN SU POSICIÓN ORIGINAL TODOS LOS ESPACIOS, NÚMEROS Y SIGNOS DE PUNTUACIÓN
                    - SE CONSIDERA PALABRA ÚNICAMENTE A UNA SECUENCIA CONSECUTIVA DE LETRAS (DE LA "A" A LA "Z, MAYÚSCULAS, MINÚSCULAS; PARA SIMPLIFICAR, SIN TILDES NI Ñ")
                    - CUALQUIER OTRO CARÁCTER (ESPACIOS, COMAS, PUNTOS, NÚMEROS, GUIONES...) DEBE PERMANECER INTACTO EN SU ÍNDICE EXACTO
                    - NO ESTÁ PERMITIDO USAR .SPLIT(), .REVERSE() NI EXPRESIONES REGULARES
                    - RESUÉLVELO RECORRIENDO LA CADENA Y MANIPULANDO LOS CARACTERES DIRECTAMENTE
*/
"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA CADENA: ");

function invertirPalabras(texto){
    let resultado="";
    let invertida="";
    let mayusculas="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let minusculas="abcdefghijklmnopqrstuvwxyz";

    for(let x=0;x<texto.length;x++){
        let letraActual=texto[x];
        let control_secuencia=0;

        for(let y=0;y<mayusculas.length;y++){
            if((letraActual==mayusculas[y])||(letraActual==minusculas[y])){
                invertida=letraActual+invertida;
                control_secuencia=1;
                break;
            }
        }
        if(control_secuencia==0){
            resultado=resultado+invertida+letraActual;
            invertida="";
        }
    }

    resultado=resultado+invertida;

    console.log("ORIGINAL:",texto);
    console.log("MODIFICADO:",resultado);
}

invertirPalabras(cadena);