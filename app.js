let listaDeNumerosSorteados = []
let numeroLimite = 10;
let numeroSecreto = numeroAleatorio(); 
let tentativas = 1;

//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'jogo do número secreto';

//et paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'digite um número entre 1 e 10';

function textoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function msgInicial() {
    textoNaTela('h1', 'jogo do número secreto');
    textoNaTela('p', 'digite um número entre 1 e 10');
}

msgInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        textoNaTela('h1', 'acertou!');
        let plaTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
        let msgTentativas = `você acertou o numero secreto com ${tentativas} ${plaTentativas}`;
        textoNaTela('p', msgTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            textoNaTela('p', 'o numero secreto é menor');
        } else {
            textoNaTela('p', 'o número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

function numeroAleatorio() {
    let numeroEscolhido = parseInt (Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = []
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}
    
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';

}
function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    tentativas = 1;
    msgInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}