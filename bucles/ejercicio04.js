/*
EJERCICIO 4 - DADA UNA FRASE, CONTAR CUANTAS VOCALES DE CADA TIPO APARECEN - UTILIZAR FUNCTIONS
    EJEMPLO:
        HoY fuI A comprar el PAN
        3 - A
        1 - E
        1 - I
        2 - O
        1 - U
*/

"use strict";

const prompt=require("prompt-sync")();
let frase=prompt("Introduce una frase: ");
let transf=frase.toLowerCase();
let longitud=frase.length;
let a=0;
let e=0;
let i=0;
let o=0;
let u=0;

function contar(letra){
    for(let x=0;x<longitud;x++){
        if(letra[x]==="a"){
            a++;
        }
        else{
            if(letra[x]==="e"){
                e++;
            }
            else{
                if(letra[x]==="i"){
                    i++;
                }
                else{
                    if(letra[x]==="o"){
                        o++;
                    }
                    else{
                        if(letra[x]==="u"){
                            u++;
                        }
                    }
                }
            }
        }
    }
}

contar(transf);

console.log("Vocales A: "+a);
console.log("Vocales E: "+e);
console.log("Vocales I: "+i);
console.log("Vocales O: "+o);
console.log("Vocales U: "+u);