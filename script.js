// 1. ANIMAÇÃO DE CONTADORES NUMÉRICOS
function animarContadores() {
    const contadores = document.querySelectorAll('.stat-number');
    const velocidade = 60; 

    contadores.forEach(contador => {
        const atualizarTexto = () => {
            const alvo = +contador.getAttribute('data-target');
            const textoAtual = +contador.innerText.replace('%', '');

            const incremento = alvo / velocidade;

            if (textoAtual < alvo) {
                contador.innerText = Math.ceil(textoAtual + incremento) + "%";
                setTimeout(atualizarTexto, 25);
            } else {
                contador.innerText = alvo + "%";
            }
        };
        atualizarTexto();
    });
}

// Monitora o scroll para ativar o contador
let animado = false;
window.addEventListener('scroll', () => {
    const secaoDados = document.getElementById('problema');
    if (!secaoDados) return;
    
    const posicaoSecao = secaoDados.getBoundingClientRect().top;
    const alturaTela = window.innerHeight;

    if (posicaoSecao < alturaTela - 150 && !animado) {
        animarContadores();
        animado = true;
    }
});


// 2. INTERATIVIDADE DOS CARDS (VIRAR AO CLICAR)
function revelarDetalhe(card) {
    card.classList.toggle('revelado');
}


// 3. INTERATIVIDADE DO SIMULADOR/QUIZ
function responderQuiz(opcao) {
    const boxResultado = document.getElementById('quiz-resultado');
    boxResultado.style.display = 'block';
    
    let mensagem = "";
    
    if (opcao === 'A') {
        mensagem = "<strong>Ótima escolha tecnológica!</strong> Sensores reduzem o desperdício imediato de água pura, mas lembre-se que a tecnologia precisa de um ecossistema equilibrado para funcionar a longo prazo.";
        boxResultado.style.backgroundColor = "#e0f2fe";
        boxResultado.style.color = "#0077b6";
    } else if (opcao === 'B') {
        mensagem = "<strong>Visão sustentável perfeita!</strong> Proteger as florestas e nascentes garante que a água continue existindo na sua região pelos próximos 50 anos. É a base da agricultura regenerativa.";
        boxResultado.style.backgroundColor = "#d1fae5";
        boxResultado.style.color = "#2a9d8f";
    } else if (opcao === 'C') {
        mensagem = "<strong>Foco em resiliência!</strong> Sementes adaptadas garantem que, mesmo em safras com pouquíssima chuva, a planta consiga produzir alimento e evitar a falência da lavoura.";
        boxResultado.style.backgroundColor = "#fef1d2";
        boxResultado.style.color = "#b7791f";
    }
    
    boxResultado.innerHTML = mensagem;
}
// Abre e fecha o painel de acessibilidade lateral
function toggleMenuAcessibilidade() {
    const painel = document.getElementById('painel-acessibilidade');
    painel.classList.toggle('aberto');
}

// Alterna o Modo Claro / Escuro aplicando uma classe no HTML body
function alternarModoEscuro() {
    document.body.classList.toggle('modo-escuro');
}

// Função de Leitura de Tela (Texto para Voz)
let sintetizador = window.speechSynthesis;
let escutandoExpressao;

function ouvirPagina() {
    // Para qualquer áudio que já esteja rodando antes de começar
    pararAudio();

    // 1. Em vez de ler o body inteiro, pegamos apenas as seções de conteúdo reais
    const elementosParaLer = document.querySelectorAll('header, section, footer');
    let textoColetado = "";

    elementosParaLer.forEach(elemento => {
        // Ignora o painel de acessibilidade se ele estiver dentro de algum desses elementos
        if (!elemento.contains(document.getElementById('painel-acessibilidade'))) {
            textoColetado += elemento.innerText + " ";
        }
    });

    // 2. Expressão Regular (Regex) mágica para remover os emojis do texto antes de ler
    const textoSemEmojis = textoColetado.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF])/g, '');

    // 3. Configura a voz com o texto limpo
    escutandoExpressao = new SpeechSynthesisUtterance(textoSemEmojis);
    escutandoExpressao.lang = 'pt-BR';
    escutandoExpressao.rate = 1.1;
    
    sintetizador.speak(escutandoExpressao);
}
function pararAudio() {
    if (sintetizador ? sintetizador.speaking : false) {
        sintetizador.cancel();
    }
}

// Ativa o Bonequinho do VLibras na tela para tradução de sinais
function ativarVLibras() {
    const botaoVlibrasOficial = document.querySelector('[vw-access-button]');
    if (botaoVlibrasOficial) {
        botaoVlibrasOficial.click(); // Dispara o clique no plugin do governo
    }
}