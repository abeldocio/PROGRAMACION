/* PREGUNTA 6 - SIN UTILIZAR BUCLES, REALIZA EL SIGUIENTE EJERCICIO
            1) COMPROBAR SI EL PRIMER ALUMNO ESTÁ APROBADO O SUSPENSO
            2) COMPROBAR SI EL ÚLTIMO ALUMNO TIENE UNA NOTA SUPERIOR A 5
            3) COMPROBAR SI EL TERCER ALUMNO TIENE UN A NOTA SUPERIOR A LA MEDIA DE 7
            4) MOSTRAR UN MENSAJE INDICANDO SI EL ARRAY CONTIENE EXACTAMENTE 10 NOTAS
            5) COMPROBAR SI EL SEGUNDO Y EL QUINTO ALUMNO TIENEN LA MISMA NOTA
            6) MOSTRAR UN MENSAJE INDICANDO SI TODOS LOS ALUMNOS TIENE UNA NOTA SUPERIOR O IGUAL A 5 (UTILIZANDO LAS POSICIONES DEL ARRAY)
*/

"use strict";
const prompt=require("prompt-sync")();
let opcion=parseInt(prompt("INTRODUCE UNA OPCIÓN (1,2,3,4,5,6): "));

let nota=[8,9,5,3,4,7,8,9,6,2];

if(!isNaN(opcion)){
    switch(opcion){
        case 1:
            if(nota[0]>=5){
                console.log("EL PRIMER ALUMNO ESTÁ APROBADO");
            } else{
                console.log("EL PRIMER ALUMNO ESTÁ SUSPENSO");
            }
            break;
        case 2:
            if(nota[9]>5){
                console.log("EL ÚLTIMO ALUMNO TIENE UNA NOTA SUPERIOR A 5");
            } else{
                console.log("EL ÚLTIMO ALUMNO TIENE UNA NOTA INFERIOR A 5");
            }
            break;
        case 3:
            if(nota[2]>7){
                console.log("EL TERCER ALUMNO TIENE UNA NOTA SUPERIOR A 7");
            } else{
                console.log("EL TERCER ALUMNO TIENE UNA NOTA INFERIOR A 7");
            }
            break;
        case 4:
            if(!isNaN(nota[0])&&!isNaN(nota[1])&&!isNaN(nota[2])&&!isNaN(nota[3])&&!isNaN(nota[4])&&!isNaN(nota[5])&&!isNaN(nota[6])&&!isNaN(nota[7])&&!isNaN(nota[8])&&!isNaN(nota[9])){
                console.log("EL ARRAY CONTIENE 10 NOTAS");
            } else{
                console.log("EL ARRAY CONTIENE MENOS DE 10 NOTAS");
            }
            break;
        case 5:
            if(nota[1]==nota[4]){
                console.log("EL SEGUNDO ALUMNO Y EL QUINTO ALUMNO TIENEN LA MISMA NOTA");
            } else{
                console.log("EL SEGUNDO ALUMNO Y EL QUINTO ALUMNO TIENEN DIFERENTE NOTA");
            }
            break;
        case 6:
            if((nota[0]>=5)&&(nota[1]>=5)&&(nota[2]>=5)&&(nota[3]>=5)&&(nota[4]>=5)&&(nota[5]>=5)&&(nota[6]>=5)&&(nota[7]>=5)&&(nota[8]>=5)&&(nota[9]>=5)){
                console.log("TODOS LOS ALUMNOS TIENEN UNA NOTA SUPERIOR O IGUAL A 5");
            } else{
                console.log("NO TODOS LOS ALUMNOS TIENEN UNA NOTA SUPERIOR O IGUAL A 5");
            }
            break;
        default:
            console.log("ERROR. OPCIÓN NO VÁLIDA");
            break;
    }
} else{
    console.log("ERROR. NO HAS INTRODUCIDO NINGUNA OPCIÓN");
}