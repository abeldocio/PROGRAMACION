/*
EJERCICIO 16.2 (NIVEL MEDIO)
SIMULAR UN CAJERO AUTOMÁTICO: EJECUTAR EL PROGRAMA EN EL QUE SE SOLICITE EL NOMBRE DE USUARIO Y EL SALDO INICIAL 250 EUROS
DESPUÉS, APARECE UN MENÚ DE 4 OPCIONES:
    1: CONSULTAR SALDO  -   MOSTAR SALDO DISPONIBLE
    2: INGRESAR DINERO  -   SOLICITAR CANTIDAD EN MENSAJE + SUMAR EL SALDO    
    3: RETIRAR DINERO   -   SOLICITAR CANTIDAD EN MENSAJE + RETIRAR EL SALDO
    4: SALIR            -   MENSAJE DE DESPEDIDA Y SALIR
(*) SI SE APLICA EN EL MENU OTRO NUMERO QUE NO SEA DEL 1-4: MOSTRAR MENSAJE DE "OPCION INTRODUCIDA NO VALIDO"

UNA VEZ HECHO EL PROGRAMA AÑADIR 2 MODIFICACIONES:
    1: APLICAR COMISIÓN DE 2 EUROS POR CADA 100 EUROS RETIRADOS
    2: SOLICITAR UN CÓDIGO PIN PARA EL USUARIO. SI NO ES EL CORRECTO, MOSTRAR UN MENSAJE DE ERROR Y NO EJECUTAR EL PROGRAMA.
    3: PERMITIR INICIAR CON 3 USUARIOS DIFERENTES <- SE AÑADE EN ESTE .JS

EN ESTA VERSIÓN SE REALIZA LA MODIFICACIÓN N.3, PARA PODER INICIAR CON 3 USUARIOS DIFERENTES
*/

"use strict";

const prompt=require("prompt-sync")();
let nombre=prompt("Introduce tu nombre: ");
let pin=prompt("Introduzca su PIN (4 números): ");
let pin2=parseInt(pin);

let opcion;
let saldo=250;          // SALDO DEL USUARIO
let sumar=0;              // PARA SUMAR OPCION INGRESO
let restar=0;             // PARA RESTAR OPCION RETIRADA
let comision=0;           // POR CADA 100 EUROS DE RETIRADA -2EUROS

// PARA 3 USUARIOS
let nombres=["Abel","Carlos","Pablo"];
let pins=[1234,4321,3412];
let correcto=false;

//PARA 3 USUARIOS
if((nombres[0]==nombre)&&(pins[0]==pin)){
    correcto=true;
}

if((nombres[1]==nombre)&&(pins[1]==pin)){
    correcto=true;
}

if((nombres[2]==nombre)&&(pins[1]==pin)){
    correcto=true;
}


if(correcto==true){
    console.log("Bienvenido al cajero automático, "+nombre);
    opcion=parseInt(prompt("¿Qué es lo que quiere realizar? (1-CONSULTAR, 2-INGRESAR, 3-RETIRAR, 4-SALIR): "));

    switch(opcion){
        case 1:
            console.log(nombre+", su saldo disponible es: "+saldo+" euros.");
            break;

        case 2:
            sumar=parseInt(prompt("¿Cuánto quiere ingresar?: "));

            if(sumar>=0){
                saldo=saldo+sumar;
                console.log(nombre+", actualmente su saldo disponible es: "+saldo+" euros.");
            }
            else{
                console.log("Error. Cantidad no válida");
            }
            break;

        case 3:
            restar=parseInt(prompt("¿Cuánto quiere retirar?: "));

            if((restar>0)&&(restar<=saldo)){
                saldo=saldo-restar;

                if((restar>=100)&&(restar<=246)){
                    comision=parseInt((restar/100)*2);
                    saldo=saldo-comision;
                    console.log(nombre+", actualmente su saldo disponible es: "+saldo+" euros.");
                }
            }
            else{
                console.log("Error. Cantidad no válida");
            }
            break;

        case 4:
            console.log("Adios, "+nombre);
            break;
        
        default:
            console.log("Opción introducida no válida.");
            break;
    }
}
else{
    console.log("El datos introducidos: INCORRECTO.");
}