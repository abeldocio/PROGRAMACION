/*
EJERCICIO 15 - CREAR UN SCRIPT QUE CONVIERNTE UN NÚMERO DECIMAL A BINARIO
            EL Nº DECIMAL A BINARIO SE CONVIERTE DIVIDIENDO ENTRE 2 HASTA QUE EL ÚLTIMO COCIENTE DE UN 1/0.
*/


"use strict";
const promt=require("prompt-sync")();
let decimal=parseInt(promt("INTRODUCE UN NÚMERO (DECIMAL) PARA PASARLO A BINARIO: "));

if(!isNaN(decimal)&&(decimal>=0)){
    let num=decimal;
    let binario="";

    while(num>0){
        let resto=num%2;
        binario=resto+binario;
        num=parseInt(num/2);
    }

    if(decimal==0){
        binario=0;
    }

    console.log("El número decimal",decimal,"en binario es",binario);

} else{
    console.log("ERROR. DATOS INTRODUCIDOS INCORRECTOS");
}