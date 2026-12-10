// EJERCICIOS DEL TEST

"use strict";


// PREGUNTA 1
let x=2;

switch(x){
    case 1:
        console.log("A");
    case 2:
        console.log("B");
    case 3:
        console.log("C");
        break;
    default:
        console.log("D");
}

// PREGUNTA 2
for(let i=1; i<20; i*=2){
    console.log(i);
}

// PREGUNTA 3
let a=5;
let b=10;

if(a>3 && b<10){
    console.log("X");
}else{
    if(a===5 || b===10){
        console.log("Y");
    }else{
        console.log("Z");
    }
}


// PREGUNTA 4
let s1="DAM";
let s2="DAM";

console.log(s1===s2);