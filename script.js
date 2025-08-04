const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O quanto você diria que conhece sobre a violência nas escolas e as consequências disso na educação?",
        alternativas: [
            {
                texto: "conheço bastante",
                afirmacao: "afirmação"
            },
            {
                texto: "não conheço muito",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "voce sabia que a violência nas escolas prejudica o bem-estar, o aprendizado e aumenta a insegurança, podendo levar à evasão e à reprodução de violência.?",
        alternativas: [
            {
                texto: "isso é chocante.",
                afirmacao: "afirmação"
            },
            {
                texto: "nao me deixa tão surpreso.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "A violência pode surgir por conflitos entre estudantes, influência de ambientes familiares ou sociais, uso de drogas e falta de punições adequadas. Além disso, a ausência de diálogo e apoio contribuem para o aumento desses comportamentos.?",
        alternativas: [
            {
                texto: "isso esclarece bastante as coisas.",
                afirmacao: "afirmação"
            },
            {
                texto: "eu já tinha pensado que seria isso.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "A violência escolar pode ser combatida com programas de convivência, apoio psicológico e envolvimento da comunidade.",
        alternativas: [
            {
                texto: "isso é uma boa solução.",
                afirmacao: "afirmação"
            },
            {
                texto: "insentivos como esse são bem importante.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "agora voce sente que intende mais sobre a violencia nas escolas? ",
        alternativas: [
            {
                texto: "SIM.",
                afirmacao: "afirmação"
            },
            {
                texto: "COM CERTEZA.",
                afirmacao: "afirmação"
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();