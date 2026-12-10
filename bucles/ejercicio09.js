/*
EJERCICIO 9 - CREAR UN SCRIPT QUE PIDA NÚMEROS O LETRAS SIN PARAR HASTA INTRODUCIR UN 0
              TIENE QUE MOSTAR: CONSONANTES
                                VOCALES
                                NÚMEROS
*/

"use strict";

const prompt=require("prompt-sync")();
let caracter="";
let transform="";
let caracter_num=0;
let consonante=0;
let vocal=0;
let numero=0;

function contar(){
    for(let x=0;caracter!==0;x++){
        caracter=prompt("Introduce una letra o número: ");
        transform=caracter.toLowerCase();
        caracter_num=parseInt(caracter);

        if(caracter_num==0){
            console.log("Consonantes: "+consonante);
            console.log("Vocales: "+vocal);
            console.log("Números: "+numero);
            break;
        }
        else{
            if((transform=="a")||(transform=="e")||(transform=="i")||(transform=="o")||(transform=="u")){
                vocal++;
            }
            else{
                if((caracter_num>=0)&&(caracter_num<=9)){
                    numero++;
                }
                else{
                    if((transform>="a")&&(transform<="z")){
                        consonante++;
                    }
                }
            }
        }
    }
}

contar();