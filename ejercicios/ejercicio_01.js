/*
EJERCICIO 01 - FUNCIÓN QUE PERMITA COMPROBAR QUE UN Nº SEA UN Nº DE ARMSTRONG (Nº NARCISISTA)
        EJEMPLO
            153=1³+5³+3³=1+125+27=153
            370=3³+7³+0³=27+343+0=370
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UN NÚMERO: ");
let numero=parseInt(cadena);
let cantidad=parseInt(cadena.length)


function numAstrong(num) {
    let digito=0;
    let resultado=0;

    for(let x=0;x<num.length;x++){
        digito=parseInt(num[x]**cantidad);
        resultado=resultado+digito;
    }
    
    if(num==resultado){
        console.log("EL NÚMERO",num,"ES UN NÚMERO ARMSTRONG");
    } else{
        console.log("EL NÚMERO",num,"NO ES UN NÚMERO ARMSTRONG");
    }
}

if(!isNaN(numero)){
    numAstrong(cadena);
} else{
    console.log("ERROR. DATOS INTRODUCIDOS ERRÓNEOS");
}