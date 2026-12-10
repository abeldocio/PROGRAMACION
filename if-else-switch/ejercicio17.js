/*
EJERCICIO 17 - PROGRAMA QUE CALCULE EL RANGO DE UN JUGADOR DESPUES DE COMPLETAR UNA PARTIDA DEL VIDEOJUEGO
DATOS DE ENTRADA:
    - NOMBRE JUGADOR
    - PUNTUACION ENTRE 0 A 1000
    - Nº ENEMIGOS DERROTADOS
    - 1 BOOLEAN PARA SABER SI SE DERROTO AL JEFE FINAL O TERMINADO LA MISION FINAL

SE CONSIDERA UNA PARTIDA INVALIDA SI...:
    - LA PUNTUACION ES INFERIOR A 0
    - LA PUNTUACION ES SUPERIOR A 1000
    - Nº DE ENEMIGOS DERROTADOS ES NEGATIVO
MOSTRAR UN MENSAJE DE ERROR Y ADEMAS NO MOSTRAR NINGUN RANGO OBTENIDO.

RANGO:
    - LEYENDA: SI SE COMPLETO LA MISION FINAL, CONSEGUIR AL MENOS 900 PUNTOS Y SE HAYA DERROTADO AL MENOS 20 ENEMIGOS.
    - EXPERTO: OBTENER AL MENOS 700 PUNTOS, DERROTAR AL MENOS 10 ENEMIGOS O MAS.
    - VETERANO: CONSEGUIR AL MENOS 400 PUNTOS.
    - NOVATO: NO SE CUMPLE NINGUNA DE LAS CONDICIONES ANTERIORES

LO QUE TIENE QUE MOSTRAR EL MENSAJE FINAL:
    - NOMBRE DE JUGADOR
    - PUNTUACION OBTENIDA
    - RANGO OBTENIDO

UNA VEZ HECHO EL PROGRAMA AÑADIR 2 MODIFICACIONES:
    1. SI SE COMPLETA LA MISION FINAL: BONIFICAR 100 PUNTOS, SALVO QUE SE PASE DE 1000 PUNTOS.
    2. MOSTRAR QUE LE FALTA PARA OBTENER EL SIGUIENTE RANGO.
*/

"use strict";

const prompt=require("prompt-sync")();
let name=prompt("INTRODUZCA SU NOMBRE: ");
let points=parseInt(prompt("PUNTUACIÓN OBTENIDA: "));
let control=false;
let enemy;
let final_mission;
let control_fmission=false;
let range;
let control_points;
let control_enemies;


if((points>=0)&&(points<=1000)){
    enemy=parseInt(prompt("ENEMIGOS QUE DERROTASTE: "));

    if(enemy>0){
        control=true;
        final_mission=parseInt(prompt("¿COMPLETASTE LA MISIÓN FINAL? (1-SI, 2-NO): "));

        if(final_mission===1){
            control_fmission=true;

            if(points<901){
                points=points+100;
            }
            else{
                points=1000;
            }
        }
    }

    if(control==true){
        if((control_fmission===true)&&(points>899)&&(enemy>19)){
            range="LEYENDA";
        }
        else{
            if((points>699)&&(enemy>9)){
                range="EXPERTO";
            }
            else{
                if(points>399){
                    range="VETERANO";
                }
                else{
                    range="NOVATO";
                }
            }
        }

        console.log("\nJUGADOR: "+name);
        console.log("PUNTUACIÓN: "+points);
        console.log("RANGO: "+range);
        
        switch(range){
            case "NOVATO":
                control_points=400-points;
                console.log("\nPARA OBTENER EL SIGUIENTE RANGO TE FALTA: "+control_points+" PUNTO/S MÁS");
                break;

            case "EXPERTO":
                console.log("\nPARA OBTENER EL SIGUIENTE RANGO TE FALTA: ");

                if(points<900){
                    control_points=900-points;
                    console.log(control_points+" PUNTO/S MÁS");
                }
                if(enemy<20){
                     control_enemies=20-enemy;
                     console.log("DERROTAR "+control_enemies+" ENEMIGO/S");
                }
                if(control_fmission==false){
                    console.log("COMPLETAR LA MISIÓN FINAL");
                }
                break;

            case "VETERANO":
                console.log("\nPARA OBTENER EL SIGUIENTE RANGO TE FALTA: ");

                if(points<700){
                    control_points=700-points;
                    console.log(control_points+" PUNTO/S MÁS");
                }
                if(enemy<10){
                     control_enemies=10-enemy;
                     console.log("DERROTAR "+control_enemies+" EJEMIGO/S");
                }
                break;

            default:
                console.log("\nYA OBTIENES EL MÁXIMO RANGO");
                break;
        }
    }
    else{
        console.log("\nERROR. PARTIDA INVALIDA. INSUFICIENTES ENEMIGOS DERROTADOS");
    }
}

else{
    console.log("\nERROR. PARTIDA INVALIDA. INSUFICIENTE PUNTUACIÓN OBTENIDA");
}