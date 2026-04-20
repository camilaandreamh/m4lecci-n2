// Paso 1: Pedir el diámetro al usuario
var diametro = prompt("Ingrese un diámetro de la circunferencia");

// Paso 2: Calcular el radio (mitad del diámetro)
var radio = diametro / 2;

// Paso 3: Calcular el área empleando Math.PI y Math.pow
// Usamos var como muestran tus diapos
var area = Math.PI * Math.pow(radio, 2);

// Paso 4: Mostrar el resultado por cuadro de alerta
alert("El área de la circunferencia es: " + area);

// Paso 5: Mostrar el resultado por la consola (console.log)
console.log("El área calculada es: " + area);

// Paso 6: Imprimir el resultado en la página HTML
document.getElementById("resultado").innerHTML = "<h3>El resultado del área es: " + area + "</h3>";