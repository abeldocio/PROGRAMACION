// EJERCICIO 06 - PROGRAMA QUE ORDENE DE MAYOR A MENOR LOS 3 NÚMEROS QUE SE VAN A INTRODUCIR

"use strict";

let n1=10;
let n2=8;
let n3=10;
let mayor;
let medio;
let menor;

if((n1>n2)&&(n1>n3)){
    mayor=n1;

    if((n2>n3)&&(n2==n3)){
        medio=n2;
        menor=n3;
    }
    else{
        medio=n3;
        menor=n2;
    }
}
else{
    if(n2>n3){
        mayor=n2;

        if(n1>n3){
            medio=n1;
            menor=n3;
        }
        else{
            medio=n3;
            menor=n1;
        }
    }
    else{
        mayor=n3;
        
        if(n1>n2){ 
            medio=n1;
            menor=n2;
        }
        else{
            medio=n2;
            menor=n1;
        }
    }
}

console.log("El orden sería el siguiente: "+mayor+","+medio+","+menor);