/*
EJERCICIO 2- RECIBE UNA CADEA DE 2 O MÁS CARACTERES
    A) CONTAR VOCALES
    B) CONTAR "L"
    C) CONTAR ESPACIOS EN BLANCO
*/

"use strict";

let prompt=require("prompt-sync")();
let cadena=prompt("Introduce una palabra: ");
let vocales=0;
let letra_l=0;
let espacio_blanco=0;
let transf=cadena.toLowerCase();

if(cadena.length>=2){

    // CONTAR VOCALES
    if((transf[0]==="a")||(transf[0]==="e")||(transf[0]==="i")||(transf[0]==="o")||(transf[0]==="u")){
        vocales=vocales+1;
    }

    if((transf[1]==="a")||(transf[1]==="e")||(transf[1]==="i")||(transf[1]==="o")||(transf[1]==="u")){
        vocales=vocales+1;
    }

    if((transf[2]==="a")||(transf[2]==="e")||(transf[2]==="i")||(transf[2]==="o")||(transf[2]==="u")){
        vocales=vocales+1;
    }

    if((transf[3]==="a")||(transf[3]==="e")||(transf[3]==="i")||(transf[3]==="o")||(transf[3]==="u")){
        vocales=vocales+1;
    }

    if((transf[4]==="a")||(transf[4]==="e")||(transf[4]==="i")||(transf[4]==="o")||(transf[4]==="u")){
        vocales=vocales+1;
    }

    if((transf[5]==="a")||(transf[5]==="e")||(transf[5]==="i")||(transf[5]==="o")||(transf[5]==="u")){
        vocales=vocales+1;
    }

    // CONTAR "L"
    if(cadena[0]==="L"){
        letra_l=letra_l+1;
    }

    if(cadena[1]==="L"){
        letra_l=letra_l+1;
    }

    if(cadena[2]==="L"){
        letra_l=letra_l+1;
    }

    if(cadena[3]==="L"){
        letra_l=letra_l+1;
    }

    if(cadena[4]==="L"){
        letra_l=letra_l+1;
    }

    if(cadena[5]==="L"){
        letra_l=letra_l+1;
    }

    // CONTAR ESPACIOS EN BLANCO
    if(cadena[0]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    if(cadena[1]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    if(cadena[2]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    if(cadena[3]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    if(cadena[4]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    if(cadena[5]===" "){
        espacio_blanco=espacio_blanco+1;
    }

    console.log("Vocales: "+vocales);
    console.log("Letra L: "+letra_l);
    console.log("Espacio en blanco: "+espacio_blanco);
}
else{
    console.log("ERROR. Cantidad de caracteres insuficientes");
}