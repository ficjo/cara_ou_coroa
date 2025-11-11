
const scoreBox = document.getElementById("score-box");
const pontuacaoMsg = document.getElementById("pontuacao");
const moedaImg = document.getElementById("img-moeda");

let pontuacao = 0;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function jogarMoeda(event) {
    const moedaLancada = getRandomInt(2);
    let caraOuCoroa;

    if (moedaLancada == 0) {
        caraOuCoroa = 'cara';
    } else {
        caraOuCoroa = 'coroa';
    }

    if (caraOuCoroa === "cara") {
        moedaImg.src = "./img/cara.png";
    } else {
        moedaImg.src = "./img/coroa.png";
    }

    if (event === caraOuCoroa) {
        pontuacao += 10;
    } else {
        pontuacao -= 10;
    }

    if (pontuacao >= 0) {
        scoreBox.classList.remove("borda-vermelha");
        pontuacaoMsg.classList.remove("texto-vermelho");
        scoreBox.classList.add("borda-azul");
        pontuacaoMsg.classList.add("texto-azul");
    } else {
        scoreBox.classList.remove("borda-azul");
        pontuacaoMsg.classList.remove("texto-azul");
        scoreBox.classList.add("borda-vermelha");
        pontuacaoMsg.classList.add("texto-vermelho");
    }

    pontuacaoMsg.textContent = pontuacao;



}
