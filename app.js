let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto;
let tentativas = 1;

// Só inicia depois que a página carregar
document.addEventListener("DOMContentLoaded", function () {
    numeroSecreto = gerarNumeroAleatorio();
    exibirMensagemInicial();
});

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    falarTexto(texto);
}

// Função de voz corrigida
function falarTexto(texto) {
    if ('speechSynthesis' in window) {
        let fala = new SpeechSynthesisUtterance(texto);
        fala.lang = 'pt-BR';
        fala.rate = 1.2;
        window.speechSynthesis.speak(fala);
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', `Escolha um número entre 1 e ${numeroLimite}`);
}

function verificarChute() {
    let chute = parseInt(document.querySelector('input').value);

    if (isNaN(chute)) {
        exibirTextoNaTela('p', 'Digite um número válido!');
        return;
    }

    if (chute === numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagem = `Você descobriu com ${tentativas} ${palavraTentativa}!`;

        exibirTextoNaTela('p', mensagem);
        document.getElementById('reiniciar').disabled = false;

    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }

        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {

    if (listaDeNumerosSorteados.length === numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    let numeroEscolhido;

    do {
        numeroEscolhido = Math.floor(Math.random() * numeroLimite) + 1;
    } while (listaDeNumerosSorteados.includes(numeroEscolhido));

    listaDeNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
}

function limparCampo() {
    document.querySelector('input').value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').disabled = true;
}
