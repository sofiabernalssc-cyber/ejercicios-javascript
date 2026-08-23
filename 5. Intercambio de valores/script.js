function intercambiarValores() {
    let a = Number(prompt("Ingrese el valor de A:"));
    let b = Number(prompt("Ingrese el valor de B:"));
    let auxiliar = a;
    a = b;
    b = auxiliar;
    document.getElementById("resultado").innerHTML =
        "Después del intercambio:<br>" +
        "Valor de A: " + a + "<br>" +
        "Valor de B: " + b;
}