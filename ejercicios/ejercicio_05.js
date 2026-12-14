/*
EJERCICIO 05 - ALGORITMO DE ENCRIPTACIÓN DE KARACA - UTILIZAR FUNCIÓN
    PASOS:
        1)  banana -> ananab (DE LA PALABRA QUE SE INTRODUCE, DARLE LA VUELTA)
        2)  a -> 0
            e -> 1
            i -> 2      ->      0n0n0b
            o -> 3
            u -> 4
        3) "aca" -> 0n0n0baca
    IMPORTANTE: NO USAR FUNCIONES DE LENGUAJE, TODO HA DE SER MANUAL
    RESULTADO:
        ENTRADA ->  CADENA X TECLADO
        SALIDA ->   ORIGINAL: "XXXX"
                    ENCRIPTADA: "YYYY"
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA: ");

function encriptacion(palabra){
    let inversa="";

    for(let x=0; x<palabra.length; x++){
        inversa=palabra[x]+inversa;
    }

    let palabra_encrip=convertir(inversa);
    palabra_encrip=palabra_encrip+"aca";

    console.log("ORIGINAL:",palabra);
    console.log("ENCRIPTADA:",palabra_encrip);
}

function convertir(palabra){
    let mayuscula="AEIOU";
    let minuscula="aeiou";
    let resultado="";

    for(let x=0; x<palabra.length; x++){
        let primera_letra=palabra[x];
        let control_vocal=false;

        for(let y=0; y<mayuscula.length; y++){
            if(primera_letra==mayuscula[y]){
                resultado+=y;
                control_vocal=true;
            }else{
                if(primera_letra==minuscula[y]){
                    resultado+=y;
                    control_vocal=true;
                }
            }
        }
        if(!control_vocal){
            resultado+=primera_letra;
        }
    }
    return resultado;/*
EJERCICIO 05 - ALGORITMO DE ENCRIPTACIÓN DE KARACA - UTILIZAR FUNCIÓN
    PASOS:
        1)  banana -> ananab (DE LA PALABRA QUE SE INTRODUCE, DARLE LA VUELTA)
        2)  a -> 0
            e -> 1
            i -> 2      ->      0n0n0b
            o -> 3
            u -> 4
        3) "aca" -> 0n0n0baca
    IMPORTANTE: NO USAR FUNCIONES DE LENGUAJE, TODO HA DE SER MANUAL
    RESULTADO:
        ENTRADA ->  CADENA X TECLADO
        SALIDA ->   ORIGINAL: "XXXX"
                    ENCRIPTADA: "YYYY"
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA: ");

function encriptacion(palabra){
    let inversa="";

    for(let x=0; x<palabra.length; x++){
        inversa=palabra[x]+inversa;
    }

    let palabra_encrip=convertir(inversa);
    palabra_encrip=palabra_encrip+"aca";

    console.log("ORIGINAL:",palabra);
    console.log("ENCRIPTADA:",palabra_encrip);
}

function convertir(palabra){
    let mayuscula="AEIOU";
    let minuscula="aeiou";
    let resultado="";

    for(let x=0; x<palabra.length; x++){
        let primera_letra=palabra[x];
        let control_vocal=false;

        for(let y=0; y<mayuscula.length; y++){
            if(primera_letra==mayuscula[y]){
                resultado+=y;
                control_vocal=true;
                break;
            }else{
                if(primera_letra==minuscula[y]){
                    resultado+=y;
                    control_vocal=true;
                    break;
                }
            }
        }
        if(!control_vocal){
            resultado+=primera_letra;
        }
    }
    return resultado;
}

if(cadena.length>0){
    encriptacion(cadena);
}else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}
}

if(cadena.length>0){
    encriptacion(cadena);
}else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}