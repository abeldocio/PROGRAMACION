/*
EJERCICIO 3.2 - DADO UN ARRAY DE 3 ANIMALES
    A) DAR LA VUELTA EL NOMBRE DE CADA ANIMAL
    B) LETRAS TOTALES DE CADA ELEMENTO
    C) CAMBIAR ELEMENTO 1 POR EL 3

EN ESTE CASO DOY LA OPCIÓN DE HACERLO CON MENÚ
*/

"use strict";

let array=["gato","pato","mono"];
let cadena1=array[0];
let cadena2=array[1];
let cadena3=array[2];
let prompt=require("prompt-sync")();
let opcion=parseInt(prompt("¿Cuál quieres dar la vuelta? (1,2,3): "));
let inversa="";
let cambio="";

switch(opcion){
    case 1:
        inversa=cadena1[3]+cadena1[2]+cadena1[1]+cadena1[0];
        console.log("\nOriginal: "+cadena1);
        console.log("Inversa: "+inversa);
        break;
    case 2:
        inversa=cadena2[3]+cadena2[2]+cadena2[1]+cadena2[0];
        console.log("\nOriginal: "+cadena2);
        console.log("Inversa: "+inversa);
        break;
    case 3:
        inversa=cadena3[3]+cadena3[2]+cadena3[1]+cadena3[0];
        console.log("\nOriginal: "+cadena3);
        console.log("Inversa: "+inversa);
        break;
    default:
        console.log("ERROR. Opción no válida");
        break;
}

// CUENTA LOS CARACTERES TOTALES DE CADA ELEMENTO
console.log("\n"+cadena1+" tiene "+cadena1.length+" caracteres");
console.log(cadena2+" tiene "+cadena2.length+" caracteres");
console.log(cadena3+" tiene "+cadena1.length+" caracteres\n");

// CUENTA LOS CARACTERES TOTALES DE LOS 3 ELEMENTOS
let suma=parseInt(cadena1.length+cadena2.length+cadena3.length);
console.log("Entre los 3 elementos: "+suma+" caracteres\n");

cambio=array[0];
array[0]=array[2];
array[2]=cambio;

console.log(array);