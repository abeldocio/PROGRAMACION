// EJERCICIO 01 - CREAR PROGRAMA QUE VEA SI EL Nº ES POSITIVO, NEGATIVO O 0.

let numero=2;

if(numero<0){
    console.log("El número es: Negativo.");
}
else{
    if(numero>0){
        console.log("El número es: Positivo.");
    }
    else{
        console.log("El número es: Cero.");
    }
}

/*
Este ejercicio está mal porque cuando el número es positivo, el primer if lo ejecuta y al no cumplir, el if que tiene dentro se lo salta
y pasa directamente al else. Por lo que el resultado daría "El numero es cero".

if(numero<0){
    console.log("Es un número negativo.");
    if(numero>0){
        console.log("Es un número positivo.");
    }
}
else{
    console.log("El número es cero.");
}*/