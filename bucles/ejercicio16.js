/*
EJERCICIO 16  FUNCIÓN QUE RECIBA 2 CADENAS COMO PARÁMETRO (STR1,STR2)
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
    for(let x=0;x<cadena1.length;x++){
        let letra=cadena1[x];
        let controlador=false;

        for(let y=0;y<cadena2.length;y++){
            if(letra==cadena2[y]){
                controlador=true;
                break;
            }
        }
        if(controlador==false){
            out1=out1+letra;
        }
    }

    // PARA OUT2 - ENCONTRAR CARACTERES PRESENTES EN STR2 PERO NO EN STR1
    for(let i=0;i<cadena2.length;i++){
        let letra=cadena2[i];
        let controlador=false;

        for(let j=0;j<cadena1.length;j++){
            if(letra==cadena1[j]){
                controlador=true;
                break;
            }
        }
        if(controlador==false){
            out2=out2+letra;
        }
    }

    return {out1,out2};
}

if((str1.length>0)&&(str2.length>0)){
    console.log({str1,str2});
    console.log(caracteresCadenas(str1,str2));
} else{
    console.log("ERROR. NO SE INTRODUJO DATOS");
}
