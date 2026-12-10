/* EJERCICIO 5 - CREA UNA FUNCIÓN QUE RECIBA UN ARRAY DE 3 COLORES, Y MUESTRE POR PANTALLA LA INFORMACIÓN DEL ARRAY ORIGINAL,
                DEL ARRAY CON ORDEN INVERSO Y, POR ÚLTIMO, CUENTE EL NÚMERO DE LETRAS TOTALES QUE HAY EN TODOS LOS ELEMENTOS
*/

"use strict";

let array=["blanco","naranja","amarillo"];

function mostrarInfo(a){
    let posicion=2;
    let inversa=[];
    let longitud=0;

    for(let x=0;x<a.length;x++){
        longitud=longitud+a[x].length;
        inversa[posicion]=a[x];
        posicion--;       
    }

    console.log("ORIGINAL",a);
    console.log("INVERSO",inversa);
    console.log("LETRAS TOTAL",longitud);
}

mostrarInfo(array);