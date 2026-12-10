/*
EJERCICIO 16.2  FUNCIÓN QUE RECIBA 2 CADENAS COMO PARÁMETRO (STR1,STR2)
            DEVUELVA 2 CADENAS (OUT1,OUT2)

                OUT1 - TODOS LOS CARACTERES PRESENTES EN STR1 PERO NO EN STR2
                OUT2 - TODOS LOS CARACTERES PRESENTES EN STR2 PERO NO EN STR1
*/

"use strict";
const prompt=require("prompt-sync")();
let str1=prompt("INTRODUCE UNA CADENA: ");
let str2=prompt("INTRODUCE OTRA CADENA: ");

function caracteresCadenas(cadena1,cadena2){
    let out1="";
    let out2="";
    
    // PARA OUT1 - ENCONTRAR CARACTERES PRESENTES EN STR1 PERO NO EN STR2
    for(let x=0; x<cadena1.length;x++){
        let letra=cadena1[x];
        let controlador=false;
        let y=0;

        while((!controlador)&&(y<cadena2.length)){
            if(letra==cadena2[y]){
                controlador=true;
            }
            y++;
        }

        if(!controlador){
            out1=out1+letra;
        }
    }

    // PARA OUT2 - ENCONTRAR CARACTERES PRESENTES EN STR2 PERO NO EN STR1
    for(let x=0; x<cadena2.length;x++){
        let letra=cadena2[x];
        let controlador=false;
        let y=0;

        while((!controlador)&&(y<cadena1.length)){
            if(letra==cadena1[y]){
                controlador=true;
            }
            y++;
        }

        if(!controlador){
            out2=out2+letra;
        }
    }

    return {out1,out2};
}

if((str1.length>0)&&(str2.length>0)){
    console.log({str1,str2});
    console.log(caracteresCadenas(str1,str2));
} else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}