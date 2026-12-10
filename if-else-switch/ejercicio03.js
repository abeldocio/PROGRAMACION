// EJERCICIO 03 - PROGRAMA QUE 2 NÚMEROS, DEVUELVA EL COCIENTE DEL 1º ENTRE EL 2º. CUIDADO CON LAS EXCEPCIONES

let num1=8;
let num2=10;

if((num1>0)&&(num2>0)){
    console.log("El resultado es: "+num1/num2);
}
else{ //NUMEROS INTRODUCIDOS ES 0
    console.log("ERROR. No se puede ejecutar.");
}


/* RESUELTO POR EL PROFESOR:

if(num2==0){
    console.log("ERROR. No se puede ejecutar.");
}
else{
    console.log("El resultado es: "+num1/num2);
}
*/