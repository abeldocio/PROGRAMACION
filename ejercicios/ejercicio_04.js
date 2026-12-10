/*
EJERCICIO 04 - PROGRAMA DEL JUEGO PIEDRA, PAPEL Y TIJERA.
            SI GANA PLAYER 1:   PLAYER 1    <- SALIDA
            SI GANA PLAYER 2:   PLAYER 2    <- SALIDA
            SI EMPATAN:         TIE         <- SALIDA
        EJEMPLO:    [(R,S), (P,S), (R,S)]
                        1       2       1   <- GANA PLAYER 1
*/

"use strict";
const prompt=require("prompt-sync")();
let jugador=["JUGADOR1","JUGADOR2"];
let partida=[];
let control=[];
let resultado=[];

function partidaJugador(num){
    let inicio="";
     while((isNaN(inicio))||(inicio<1)||(inicio>3)){
        inicio=parseInt(prompt(jugador[num]+" ¿QUÉ ELIJES? (1-3): "));
    }
    return inicio;
}

function partidaGanada(opcion){
    let gana=0;
    if(opcion[0]==1){
        if(opcion[1]==2){
            gana=2;
        }else{
            if(opcion[1]==3){
                gana=1;
            }
        }
    }else{
        if(opcion[0]==2){
            if(opcion[1]==3){
                gana=2;
            }else{
                if(opcion[1]==1){
                    gana=1;
                }
            }
        }else{
            if(opcion[0]==3){
                if(opcion[1]==1){
                    gana=2;
                }else{
                    if(opcion[1]==2){
                        gana=1;
                    }
                }
            }
        }
    }
    
    return gana;
}

function ganador(control){
    let j1=0;
    let j2=0;
    for(let x=0; x<3; x++){
        switch(control[x]){
            case 1:
                j1++;
                break;
            case 2:
                j2++;
                break;
            default:
                break;
        }
    }
    if(j1>j2){
        console.log("JUGADOR 1");
    }else{
        if(j2>j1){
            console.log("JUGADOR 2");
        }else{
            console.log("EMPATE");
        }
    }
}

console.log("JUEGO DE PIEDRA, PAPEL Y TIJERA");
console.log("1-PIEDRA");
console.log("2-PAPEL");
console.log("3-TIJERA");

for(let x=0; x<3; x++){
    for(let y=0; y<2; y++){
        partida[y]=partidaJugador(y);
    }
    console.log("\nPARTIDA",x+1,":",partida);
    resultado[x]=partida[0]+","+partida[1];
    control[x]=partidaGanada(partida);
}
console.log(resultado);
ganador(control);