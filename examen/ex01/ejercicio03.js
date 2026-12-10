/*
EJERCICIO 3 - DADO UN ARRAY DE 3 ANIMALES
    A) DAR LA VUELTA EL NOMBRE DE CADA ANIMAL
    B) LETRAS TOTALES DE CADA ELEMENTO
    C) CAMBIAR ELEMENTO 1 POR EL 3
*/

"use strict";

let array=["gato","pato","mono"];
let cadena1=array[0];
let cadena2=array[1];
let cadena3=array[2];
let inversa1="";
let inversa2="";
let inversa3="";
let cambio="";

inversa1=cadena1[3]+cadena1[2]+cadena1[1]+cadena1[0];
inversa2=cadena2[3]+cadena2[2]+cadena2[1]+cadena2[0];
inversa3=cadena3[3]+cadena3[2]+cadena3[1]+cadena3[0];

console.log("Original: "+cadena1);
console.log("Inversa: "+inversa1);

console.log("Original: "+cadena2);
console.log("Inversa: "+inversa2);

console.log("Original: "+cadena3);
console.log("Inversa: "+inversa3);


console.log(cadena1.length+","+cadena2.length+","+cadena3.length);

cambio=array[0];
array[0]=array[2];
array[2]=cambio;

console.log(array);