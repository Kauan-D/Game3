let numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec);

let acertou = document.getElementById("acertou");
let erro = document.getElementById("erro");
let alarm = document.getElementById("alarm");
let gameover = document.getElementById("gameOver");
let nomeUser = localStorage.getItem("nomeUser");

let tentativas = 0;
let jogoAtivo = true;
let limite = 4;

function iniciaJogo(){
      nomeUser = document.getElementById("nomeUser").value;
      console.log(nomeUser)
      localStorage.setItem("nomeUser", nomeUser);
      window.location.href = "game.html";
      document.getElementById("nomeUser").src = "https://ichef.bbci.co.uk/images/ic/512xn/p09j7x4c.jpg.webp";
}

function start() {

    if (!jogoAtivo) return;

    document.getElementById("batata").innerText = nomeUser + " Aguardando resultado...";
    document.getElementById("mine").src = "https://i.gifer.com/ZKZg.gif";
    
    if (alarm) {
        alarm.currentTime = 0;
        alarm.play();
    }

    setTimeout(verificarResultado, 20000);
}

function reset() {
    window.location.reload();
}

function verificarResultado() {

    let palpite = parseInt(document.getElementById("palpite").value);
    tentativas++;

    if (numSec == palpite) {

        document.getElementById("batata").innerText = nomeUser + " Parabéns você NÃO errou :> " + tentativas + "Tentativas";
        document.getElementById("mine").src = "https://img.freepik.com/fotos-premium/silhueta-de-um-homem-vencedor-segurando-o-premio-da-taca-do-trofeu-de-ouro_10139-262.jpg?semt=ais_hybrid&w=740&q=80";
        acertou.currentTime = 0;
        acertou.play();
        jogoAtivo = false;
    }

    if(tentativas >= limite) {
        document.getElementById("batata").innerText = "Game Over, para " + nomeUser;
        document.getElementById("mine").src = "https://images2.memedroid.com/images/UPLOADED21/51ac62f79ae11.jpeg";
        gameover.currentTime = 0;
        gameover.play();
        jogoAtivo = false;
    } else if(numSec > palpite) {
        document.getElementById("batata").innerText = nomeUser + " o número é maior";
        document.getElementById("mine").src = "https://media.tenor.com/YFrCvyOskn8AAAAM/mario-mario-depressed.gif";
        erro.currentTime = 0;
        erro.play();
    } else if(numSec < palpite) {
        document.getElementById("batata").innerText = nomeUser + " o número é menor";
        document.getElementById("mine").src = "https://media.tenor.com/YFrCvyOskn8AAAAM/mario-mario-depressed.gif";
        erro.currentTime = 0;
        erro.play(); }
}