/*
EJERCICIO 03 - PROGRAMA DE PEDMITACIÓN,DE UNA PALABRA (DA IGUAL EL NUMERO DE CARACTERES QUE CONTENGA) SE MUESTRE DE VARIAS
MANERAS
MOSTRAR TODAS LAS COMBINACIONES POSIBLES CAMBIANDO LA POSICIÓN DE LOS CARACTERES
    EJEMPLO:    SOL     <- ENTRADA
                SLO     <- SALIDA
                OLS     <- SALIDA
                OSL     <- SALIDA
                LOS     <- SALIDA
                LSO     <- SALIDA
    (*) TENER CUIDADO QUE NO SE REPITAN LAS PALABRAS GENERADAS, POR TENER CARACTERES IGUALES
        EJEMPLO:    SOLO    <- ENTRADA
                    OLOS    <- SALIDA
                    LOSO    <- SALIDA
                    OSOL    <- SALIDA
                    SOLO... <- SALIDA
*/

"use strict";
const prompt=require("prompt-sync")();
let palabra=prompt("INTRODUCE UNA PALABRA: ");

function generarCombinacion(texto){
    if(texto.length>1){
        let resultado=[];
        let letra="";
        let permutaciones="";
        
        for(let x=0; x<texto.length; x++){
            let formar_letras="";
            letra=texto[x];
            
            for(let y=0; y<texto.length; y++){
                if(x!=y){
                    formar_letras=formar_letras+texto[y];
                }
            }

            permutaciones=generarCombinacion(formar_letras);

            for(let i=0; i<permutaciones.length; i++){
                let palabraNueva=letra+permutaciones[i];
                let repetida=false;

                for(let j=0; j<resultado.length; j++){
                    if(resultado[j]==palabraNueva){
                        repetida=true;
                    }
                }
                if(!repetida){
                    resultado[resultado.length]=palabraNueva;
                }
            }
        }
        return resultado;
    }else{
        return texto;
    }
}


if(palabra.length>0){
    let combinacion=generarCombinacion(palabra);
    console.log("PALABRA:",palabra);
    console.log("PERMUTACIONES:")
    for(let x=0; x<combinacion.length; x++){
        console.log(x+1,combinacion[x]);
    }
}else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}