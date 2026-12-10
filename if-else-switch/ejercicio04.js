/*  EJERCICIO 04 - PROGRAMA IGUAL QUE EL EJERCICIO 2, PERO DIVIDIENDO SIEMPRE EL MAYOR ENTRE EL MENOR
    
    EJ1:    n1=3    n2=5    Result: n2/n1
    EJ2:    n1=5    n2=3    Result: n1/n2
    EJ3:    n1=5    n2=0    Result: Error
    EJ4:    n1=0    n2=3    Result: Error
    EJ5:    n1=-2   n2=0    Result: n2/n1
    EJ6:    n1=0    n2=-3   Result: n1/n2

*/


let n1=0;
let n2=0;


if(n1>n2){
    if(n2==0){
        console.log("ERROR.");
    }

    else{
        console.log("n1 es mayor que n2.");
        console.log("El resultado es: "+n1/n2);
    } 
}

else{
    if(n1==0){
        console.log("ERROR.");
    }
    else{
        console.log("n2 es mayor que n1.");
        console.log("El resultado es: "+n2/n1);
    }
}


/*  RESUELTO POR EL PROFESOR:

let n1=2;
let n2=5;
let resultado;
let menor;
let mayor;

if(n1>n2){
    mayor=n1;
    menor=n2;
}
else{
    mayor=n2;
    menor=n1;
}

if(menor==0){
    console.log("ERROR.");
}
else{
    resultado=mayor/menor;
    console.log("El resultado es: "+resultado);    
}
*/