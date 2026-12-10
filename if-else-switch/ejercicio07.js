// EJERCICIO 07 - PROGRAMA QUE DIFERENCIE SI UNA VARIABLE ES UNA VOCAL O UNA CONSONANTE

"use strict";

const prompt=require("prompt-sync")();
let letra=prompt("Introduce una letra: ");

// AÑADIDOS ESTAS DOS FILAS PARA CONVERTIR LA LETRA EN MINÚSCULA PARA 1ER IF + CONTROLAR QUE SE INTRODUZCA UNA LETRA Y NO UN NÚMERO
letra=letra.toLowerCase();
let control=isNaN(letra);

if((letra.length==1)&&(control==true)){
    if((letra==="a")||(letra==="e")||(letra==="i")||(letra==="o")||(letra==="u")){
        console.log("Es una vocal.");
    }
    else{
        console.log("Es una consonante.");
    }
}
else{
    console.log("ERROR.");
}


/*
let letra="L";

if((letra==="a")||(letra==="A")||(letra==="e")||(letra==="E")||(letra==="i")||(letra==="I")||(letra==="o")||(letra==="O")||(letra==="u")||(letra==="U")){
    console.log(letra+" es una vocal.");
}
else{
    console.log(letra+" es una consonante.");
}
*/