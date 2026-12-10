/*
EJERCICIO 14 - CREAR UN PROGRAMA QUE RECOGE TODAS LAS LETRAS QUE SE INTRODUCE Y PARAR DE INTRIDUCIR HASTA QUE SE INSERTE UN 0
                UNA VEZ QUE SE TIENE EL PROGRAMA HECHO, AÑADIR LO SIGUIENTE:
                    *)INTRODUCIR HASTA 0 Y QUE MUESTRE TODO LO QUE SE ESCRIBIÓ
*/

"use strict";
const prompt=require("prompt-sync")();
let dato=prompt("INTRODUCE UNA LETRA: ");
let guardar=[];

if(dato.length>0){
    let posicion=0;
    while(dato!="0"){
        guardar[posicion]=dato;
        posicion++;
        dato=prompt("INTRODUCE UNA LETRA: ");
    }
    console.log(guardar);
    guardar.push("blanco");
    console.log(guardar);
    guardar.pop();
    console.log(guardar);
} else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO.");
}


// .push - AÑADE UNO O MÁS ELEMENTOS AL FINAL DE UN ARRAY
// .pop - ELIMINA EL ÚLTIMO ELEMENTO DE UN ARRAY
// .splice(posicion, cantidad, elementos) - AÑADE, ELIMINA O SUSTITUYE ELEMENTOS 