/*
EJERCICIO 01 -  CREA UNA FUNCIÓN QUE RECIBA UN STRING COMO PARÁMETRO Y LO ANALICE.
                ESTE STRING SERÁ TRATADO COMO UNA CONTRASEÑA Y SERÁ VÁLIDA O INVÁLIDA DEPENDIENDO DE LO SIGUIENTE:
                    - DEBE TENER UNA LONGITUD MÍNIMA DE 8 CARACTERES
                    - DEBE CONTENER AL MENOS UNA MAYÚSCULA Y UN NÚMERO
                    - NO PUEDE CONTENER ESPACIOS EN BLANCO
*/
"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA O TEXTO: ");


function analizarContrasenya(palabra){
    if(palabra.length<8){
        console.log("ERROR. CONTRASEÑA NO VÁLIDA - NO TIENE 8 O MÁS CARACTERES");
    }else{
        let mayuscula="ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
        let control=0;
        let controlEspacios=false;
        
        for(let x=0;x<palabra.length;x++){
            let letraActual=palabra[x];
            let letraNum=parseInt(palabra[x]);
            for(let y=0;y<mayuscula.length;y++){
                if(letraActual==mayuscula[y]){
                    control++;
                    break;
                }
            }
            if((letraNum>=0)||(letraNum<=9)){
                control++;
                break;
            }
        }

        if(control<2){
            console.log("ERROR. CONTRASEÑA NO VÁLIDA - NO CONTIENE AL MENOS UNA MAYÚSCULA Y UN NÚMERO");
        }else{
            for(let x=0;x<palabra[x];x++){
                if(palabra[x]==" "){
                    controlEspacios=true;
                    break;
                }
            }

            if(!controlEspacios){
                console.log("LA CONTRASEÑA ES VÁLIDA");
            }else{
                console.log("ERROR. CONTRASEÑA NO VÁLIDA - NO PUEDE CONTENER ESPACIOS EN BLANCO");
            }
        }
    }
}


if(cadena.length>0){
    analizarContrasenya(cadena);
}else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}