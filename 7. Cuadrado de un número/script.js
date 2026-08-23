function calcularCuadrado() {
    let numero = Number(prompt("Ingrese un número:"));
    let cuadrado = numero * numero;
    document.getElementById("resultado").innerHTML =
        "Número: " + numero + "<br>" +
        "Cuadrado: " + cuadrado;
}