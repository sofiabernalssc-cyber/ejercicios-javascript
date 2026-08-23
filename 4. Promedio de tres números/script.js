function calcularPromedio() {
    let numero1 = Number(prompt("Ingrese el primer número:"));
    let numero2 = Number(prompt("Ingrese el segundo número:"));
    let numero3 = Number(prompt("Ingrese el tercer número:"));
    let promedio = (numero1 + numero2 + numero3) / 3;
    document.getElementById("resultado").innerHTML =
        "Primer número: " + numero1 + "<br>" +
        "Segundo número: " + numero2 + "<br>" +
        "Tercer número: " + numero3 + "<br>" +
        "Promedio: " + promedio;
}