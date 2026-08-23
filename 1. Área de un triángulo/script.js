function calcularArea() {
    let base = Number(prompt("Ingrese la base del triángulo:"));
    let altura = Number(prompt("Ingrese la altura del triángulo:"));
    let area = (base * altura) / 2;
    document.getElementById("resultado").innerHTML =
        "Base: " + base + "<br>" +
        "Altura: " + altura + "<br>" +
        "Área del triángulo: " + area;
}
