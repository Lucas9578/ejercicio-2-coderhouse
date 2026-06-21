let numero1, numero2, resultado, operacion;

do {
    operacion = prompt("Elija una opción: \n 1 - Suma \n2 - Resta  \n3 - multiplication  \n4 - division \n5 - Salir");

    if (operacion != 1 && operacion != 2 && operacion != 3 && operacion != 4 && operacion != 5) {
        alert("Ingrese el numero de alguna de las opciones.");
        continue;
    } else if (operacion == 5) break;

    numero1 = parseFloat(prompt("Ingrese el primer numero"));
    numero2 = parseFloat(prompt("Ingrese el segundo numero"));
        
    

    switch (operacion) {
        case "1":
            resultado = numero1 + numero2;

            alert("El resultado de la suma es: " + resultado);
            break;
        
        case "2" :
            resultado = numero1 - numero2;
            
            alert("El resultado de la resta es: " + resultado);
            break;
    
        case "3" :
            resultado = numero1 * numero2;
            
            alert("El resultado de la multiplicacion es: " + resultado);
            break;

        case "4" :
            resultado = numero1 / numero2;

            alert("El resultado de la division es: " + resultado);
            break;
    }

} while (operacion != 5);
