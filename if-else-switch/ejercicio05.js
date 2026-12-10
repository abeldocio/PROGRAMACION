// EJERCICIO 05 - PROGRAMA PARA COMPROBAR SI UN AÑO ES BISIESTO

"use strict";

let anio=2100;

if(anio%4!=0){
    console.log("El año: "+anio+" no es bisiesto.");
}
else{
    if(anio%100!=0){
        console.log("El año: "+anio+" es bisiesto.");
    }
    else{
        if(anio%400===0){
            console.log("El año: "+anio+" es bisiesto.");
        }
        else{
            console.log("El año: "+anio+" no es bisiesto.");
        }
    }
}


/*
RESUELTO POR EL PROFESOR:


if((anio%4===0)&&(anio%100!=0)||(anio%400===0)){
    console.log("El año: "+anio+" es bisiesto.");
}
else{
    console.log("El año: "+anio+" no es bisiesto.");
}

*/