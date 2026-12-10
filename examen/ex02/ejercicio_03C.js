// EJERCICIO 3 - IMPLEMENTA LAS SIGUIENTES FUNCIONES

/* APARTADO C - RECIBE UNA LISTA DE NÚMEROS (AL MENOS UNO), RETORNA EL NÚMERO MAYOR DE LA LISTA
                SI NO SE PROPORCIONAN NÚMEROS, RETORNA EL MENSAJE "NO HAY NÚMEROS PARA EVALUAR" */

"use strict";
const prompt=require("prompt-sync")();

let n1=parseInt(prompt("INTRODUCE UN PRIMER NÚMERO: "));
let n2=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
let n3=parseInt(prompt("INTRODUCE UN TERCER NÚMERO: "));

function mayorNumero(a,b,c){
    if((a==b)&&(a>c)){
        return a;
    } else{
        if(a>b){
            if(a>c){
                return a;
            } else{
                return c;
            }
        } else{
            if(b>c){
                return b;
            }
            else{
                return c;
            }
        }
    }
}

if(!isNaN(n1)&&!isNaN(n2)&&!isNaN(n3)){
    console.log(mayorNumero(n1,n2,n3));
} else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}


let numeros=[1,2,5,6];

function mayor(numeros){
    if(numeros.length>0){
        let mayor=numeros[0];
        for(let x=1;x<numeros.length;x++){
            if(numeros[x]>mayor){
                mayor=numeros[x];
            }
        }
        return mayor;
    } else{
        console.log("ERROR. NO HAY NÚMEROS");
    }
}
