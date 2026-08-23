function calcularRectangulo() {
    let base = Number(prompt("Ingrese la base del rectángulo:"));
    let altura = Number(prompt("Ingrese la altura del rectángulo:"));
    let area = base * altura;
    let perimetro = 2 * (base + altura);
    document.getElementById("resultado").innerHTML =
        "Base: " + base + "<br>" +
        "Altura: " + altura + "<br>" +
        "Área: " + area + "<br>" +
        "Perímetro: " + perimetro;
}