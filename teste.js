let cor = "Azul";

function pintar() {
    cor = "Vermelho";
    console.log("Dentro da função:", cor);
}

pintar();
console.log("Fora da função:", cor);

