/*
EJERCICIO 02 -  IMPLEMENTA UNA FUNCIÓN reducirSecuencia(numeros) QUE RECIBA UN ARRAY DE NÚMEROS ENTEROS
                DEVUELVA UN NUEVO ARRAY TRAS APLICAR LAS SIGUIENTES REGLAS:
                    - RECORRE EL ARRAY DE IZQUIERDA A DERECHA COMPARANDO CADA NÚMERO CON EL SIGUIENTE
                    - SI ENCUENTRA 2 NÚMEROS CONSECUTIVOS IGUALES, SUSTITUYE ESA POSICIÓN POR SU SUMA
                    - OJO: CADA VEZ QUE REALICES UNA SUSTITUCIÓN, DEBES VOLVER A EMPEZAR LA COMPARACIÓN
                    - EL PROCESO FINALIZA CUANDO PUEDAS RECORRER EL ARRAY SIN REALIZAR CAMBIOS
*/
"use strict";
const prompt=require("prompt-sync")();
let num=[1,2,2,8,8,6,1,3,6];

function reducirSecuencia(num){
    let resultado=[];
    for(let x=0;x<num.length;x++){
        resultado[x]=num[x];
    }

    for(let x=0;x<resultado.length-1;x++){
        let numActual=resultado[x];
        let numSig=resultado[x+1];
        if(numActual==numSig){
            resultado[x]=numActual+numSig;
            x--;
        }else{
            resultado[x]=numActual;
        }
    }
    console.log("ORIGINAL:",num);
    console.log("MODIFICADO:",resultado);
}

reducirSecuencia(num);