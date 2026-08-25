const numeros = document.querySelectorAll(".numero")
const circulos = document.querySelectorAll(".circulo")
const jogo = document.querySelector("#jogo")
const scoreTexto = document.querySelector(".Score")
const mensagem = document.querySelector("#mensagem")
const avisoFase2 = document.querySelector("#avisoFase2")
const avisoNumeroErrado = document.querySelector("#avisoNumeroErrado")
const botoesFecharModal = document.querySelectorAll(".fechar-modal")

let numeroArrastado = null
let numerosCorretos = 0
let proximoNumero = 1;
let fase2 = false;
var score = 0;

// Drag
numeros.forEach(numero => {
    numero.addEventListener('dragstart', () => {
        numeroArrastado = numero


        numero.classList.add('arrastando')
    })

    numero.addEventListener('dragend', () => {
        numero.classList.remove('arrastando')
    })
})

circulos.forEach(circulo => {
    circulo.addEventListener("dragover", (event) => {
        event.preventDefault()
    })

    circulo.addEventListener('click', verificarOrdem)
})

// Drop
circulos.forEach(circulo => {
    circulo.addEventListener("drop", (event) => {
        event.preventDefault();

        const numeroDoCirculo = circulo.dataset.numero;
        const numeroArrastadoValor = numeroArrastado.dataset.numero;

        if (numeroDoCirculo === numeroArrastadoValor) {

            circulo.style.color = "white";

            // Coloca o número no círculo correto
            circulo.textContent = numeroArrastadoValor;
            circulo.classList.add('acertou');
            numeroArrastado.style.display = 'none'

            setTimeout(() => {
                circulo.classList.remove('acertou');
            }, 350)

            // Conta o acerto
            numerosCorretos++;

            // Verifica se terminou a fase 1
            if (numerosCorretos === 5) {
                passarFase2();
                iniciarFase2();
            }

        } else {
            avisoNumeroErrado.style.display = "flex";
        }
    });
});



// Iniciar fase de clicar nos numeros em ordem crescente!!!!
function iniciarFase2() {
    mensagem.textContent = "Fase 2: clique nos círculos em ordem crescente!"
    fase2 = true;
}

function passarFase2() {
    if (numerosCorretos === 5) {
        score += 5;
        scoreTexto.textContent = score;
        avisoFase2.style.display = "flex";
    }
}

botoesFecharModal.forEach(botao => {
    botao.addEventListener("click", () => {
        botao.closest(".modal").style.display = "none";
    })
})

function verificarOrdem(event) {
    if (!fase2) return;

    const numeroClicado = Number(event.currentTarget.dataset.numero);

    if (numeroClicado === proximoNumero) {
        console.log("Correto!")
        event.currentTarget.classList.add('correto');
        proximoNumero++
        if (proximoNumero === 6) {
            score += 5;
            scoreTexto.textContent = score;
            mensagem.textContent = "Parabéns! Você concluiu as duas fases e ganhou mais 5 pontos.";
            fase2 = false;
            setTimeout(reiniciarJogo, 1800);
        }
    } else {
        mensagem.textContent = "Ordem errada. Tente novamente.";
    }
}

function reiniciarJogo() {
    numeroArrastado = null;
    numerosCorretos = 0;
    proximoNumero = 1;
    mensagem.textContent = "Nova partida! Arraste cada número para o círculo correspondente.";

    circulos.forEach(circulo => {
        circulo.textContent = circulo.dataset.numero;
        circulo.style.color = "";
        circulo.classList.remove('acertou');
        circulo.classList.remove('correto');
    })

    numeros.forEach(numero => {
        numero.style.display = "flex";
    })

    posicionarCirculos();
    posicionarNumeros();
}

// Posições de número e Circulo
function sobrepoe(a, b) {

    return !(
        a.right + 12 < b.left ||
        a.left - 12 > b.right ||
        a.bottom + 12 < b.top ||
        a.top - 12 > b.bottom
    );

}



function posicionarNumeros() {

    const tamanhoNumero = 70;

    numeros.forEach(numero => {

        let tentativa = 0;

        while (tentativa < 500) {

            const x = Math.random() * (jogo.clientWidth - tamanhoNumero);
            const y = Math.random() * (jogo.clientHeight - tamanhoNumero);

            numero.style.left = `${x}px`;
            numero.style.top = `${y}px`;

            const colideComCirculo = [...circulos]
                .some(circulo => sobrepoe(numero, circulo));

            const colideComNumero = [...numeros]
                .filter(outro => outro !== numero)
                .some(outro => sobrepoe(numero, outro));

            if (!colideComCirculo && !colideComNumero) {
                break;
            }

            tentativa++;
        }

    });

}

function posicionarCirculos() {

    circulos.forEach(circulo => {

        let tentativa = 0;

        while (tentativa < 500) {

            const x = Math.random() * (jogo.clientWidth - 100);
            const y = Math.random() * (jogo.clientHeight - 100);

            circulo.style.left = `${x}px`;
            circulo.style.top = `${y}px`;

            const colideComOutro = [...circulos]
                .filter(outro => outro !== circulo)
                .some(outro => sobrepoe(circulo, outro));

            if (!colideComOutro) {
                break;
            }

            tentativa++;
        }

    });

}

posicionarCirculos()
posicionarNumeros()
