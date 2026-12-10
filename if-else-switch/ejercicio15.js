/*
EJERCICIO 15 (NIVEL FACIL):
EN UNA TAQUILLA DE CINE SE NECESITA CREAR UN PROGRAMA EN EL QUE CALCULE EL PRECIO DE LA ENTRADA SEGÚN LA EDAD DEL CLIENTE.
EL PROGRAMA DEBE SOLICITAR EL NOMBRE Y LA EDAD
DETERMINAR EL PRECIO DE LA ENTRADA SEGÚN LAS CONDICIONES SIGUIENTES:
    MENORES DE 5 AÑOS: ENTRADA GRATUITA
    ENTRE 5 A 17 AÑOS: 5 EUROS
    ENTRE 18 A 64 AÑOS: 8 EUROS
    A PARTIR DE 65 AÑOS: 6 EUROS
MOSTRAR: NOMBRE, EDAD Y PRECIO A PAGAR.
TENER EN CUENTA QUE A LA HORA DE INTRODUCIR LA EDAD, SOLO SEA VÁLIDO UN NÚMERO. NO PERMITIR "A", "B", NI -5AÑOS.
*/

"use strict";

const prompt=require("prompt-sync")();
let nombre=prompt("Introduce tu nombre: ");
let edad=prompt("Introduce tu edad: ");
let precio;

if((edad>=0)&&(edad<110)){
    if(edad<5){
        precio=0;
    }
    else{
        if((edad>6)&&(edad<18)){
            precio=5;
        }
        else{
            if((edad>17)&&(edad<65)){
                precio=8;
            }
            else{
                precio=6;
            }
        }
    }
    console.log("El cliente "+nombre+" tiene "+edad+" años. El valor de su entrada es "+ precio+" euros.");
}
else{
    console.log("Error. Datos no válidos.");
}