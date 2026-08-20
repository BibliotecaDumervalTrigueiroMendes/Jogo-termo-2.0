/* =========================================================
   TERMO DA BIBLIOTECA
   Fundação Casa de José Américo
   ========================================================= */

/* =========================================================
   1. BANCO COMPLETO DE PERGUNTAS E DICAS
========================================================= */
const perguntas = [
    // --- CATEGORIA: BIBLIOTECA ---
    {
        numero: 1,
        categoria: "biblioteca",
        pergunta: "Qual foi a primeira professora de José Américo de Almeida?",
        resposta: "Verônica",
        dica1: "O nome começa com a letra V.",
        dica2: "Possui 8 letras ao total."
    },
    {
        numero: 2,
        categoria: "biblioteca",
        pergunta: "Quem dá nome à Biblioteca da Fundação Casa de José Américo?",
        resposta: "Durmeval",
        dica1: "É o primeiro nome da autoridade homenageada.",
        dica2: "Possui 8 letras."
    },
    {
        numero: 3,
        categoria: "biblioteca",
        pergunta: "Qual o principal recurso é preservado em uma biblioteca?",
        resposta: "Livros",
        dica1: "Objetos compostos por folhas e páginas.",
        dica2: "São o símbolo maior da leitura."
    },
    {
        numero: 4,
        categoria: "biblioteca",
        pergunta: "Como chamamos o conjunto de materiais disponíveis em uma biblioteca?",
        resposta: "Acervo",
        dica1: "Começa com a letra A.",
        dica2: "Reúne obras, documentos e livros de uma instituição."
    },
    {
        numero: 5,
        categoria: "biblioteca",
        pergunta: "Que tipo de obras antigas e de valor histórico podem fazer parte do acervo?",
        resposta: "Raras",
        dica1: "Termo oposto a comuns ou frequentes.",
        dica2: "Obras difíceis de encontrar e muito valiosas."
    },
    {
        numero: 6,
        categoria: "biblioteca",
        pergunta: "Qual palavra representa a preservação da história e da cultura de uma sociedade?",
        resposta: "Memória",
        dica1: "Faculdade de reter e lembrar informações.",
        dica2: "Começa com M e termina com A."
    },
    {
        numero: 7,
        categoria: "biblioteca",
        pergunta: "Qual instituição abriga a Biblioteca Durmeval Trigueiro Mendes? (Sigla)",
        resposta: "FCJA",
        dica1: "Sigla de Fundação Casa de José Américo.",
        dica2: "Possui 4 letras."
    },
    {
        numero: 8,
        categoria: "biblioteca",
        pergunta: "Em qual cidade está localizada a Fundação Casa de José Américo?",
        resposta: "João Pessoa",
        dica1: "É a capital do estado da Paraíba.",
        dica2: "Nome composto por duas palavras."
    },
    {
        numero: 9,
        categoria: "biblioteca",
        pergunta: "Em qual estado brasileiro está localizada a biblioteca?",
        resposta: "Paraíba",
        dica1: "Estado nordestino conhecido pelo ponto mais oriental das Américas.",
        dica2: "Sua capital é João Pessoa."
    },
    {
        numero: 10,
        categoria: "biblioteca",
        pergunta: "Em qual bairro fica a Fundação Casa de José Américo?",
        resposta: "Cabo Branco",
        dica1: "Bairro praiano famoso da capital paraibana.",
        dica2: "A primeira palavra é CABO."
    },
    {
        numero: 11,
        categoria: "biblioteca",
        pergunta: "Qual espaço da Fundação é dedicado à preservação de jornais e revistas?",
        resposta: "Hemeroteca",
        dica1: "Palavra de origem grega iniciada com H.",
        dica2: "Espaço exclusivo para publicações periódicas."
    },
    {
        numero: 12,
        categoria: "biblioteca",
        pergunta: "Qual espaço da Fundação preserva objetos e informações sobre José Américo?",
        resposta: "Museu",
        dica1: "Local destinado à exposição de peças históricas.",
        dica2: "Possui apenas 5 letras."
    },
    {
        numero: 13,
        categoria: "biblioteca",
        pergunta: "Qual atividade é estimulada pelo acesso aos livros e documentos da biblioteca?",
        resposta: "Leitura",
        dica1: "Ação de decodificar e compreender palavras escritas.",
        dica2: "Começa com L."
    },
    {
        numero: 14,
        categoria: "biblioteca",
        pergunta: "Qual palavra resume a importância de preservar livros, documentos e objetos históricos?",
        resposta: "Cultura",
        dica1: "Patrimônio de conhecimentos e tradições de um povo.",
        dica2: "Começa com C."
    },
    {
        numero: 15,
        categoria: "biblioteca",
        pergunta: "Que tipo de literatura popular nordestina possui uma coleção especial na biblioteca?",
        resposta: "Cordel",
        dica1: "Folhetos rimados expostos tradicionais em cordas.",
        dica2: "Começa com C e possui 6 letras."
    },

    // --- CATEGORIA: JOSÉ AMÉRICO DE ALMEIDA ---
    {
        numero: 16,
        categoria: "jose",
        pergunta: "Em qual cidade da Paraíba nasceu José Américo de Almeida?",
        resposta: "Areia",
        dica1: "Cidade histórica localizada no Brejo Paraibano.",
        dica2: "Possui 5 letras."
    },
    {
        numero: 17,
        categoria: "jose",
        pergunta: "Em qual estado brasileiro nasceu José Américo?",
        resposta: "Paraíba",
        dica1: "Estado da região Nordeste do Brasil.",
        dica2: "Termina com a letra A."
    },
    {
        numero: 18,
        categoria: "jose",
        pergunta: "Qual foi a profissão de José Américo ligada à produção de livros?",
        resposta: "Escritor",
        dica1: "Pessoa que produz textos e obras literárias.",
        dica2: "Começa com a letra E."
    },
    {
        numero: 19,
        categoria: "jose",
        pergunta: "Qual é a obra mais famosa de José Américo?",
        resposta: "A Bagaceira",
        dica1: "Romance marco do Regionalismo de 1930.",
        dica2: "Começa com A."
    },
    {
        numero: 20,
        categoria: "jose",
        pergunta: "Qual região brasileira é muito presente na obra de José Américo?",
        resposta: "Nordeste",
        dica1: "Região composta por 9 estados brasileiros.",
        dica2: "Possui 8 letras."
    },
    {
        numero: 21,
        categoria: "jose",
        pergunta: "Em qual curso José Américo se graduou?",
        resposta: "Direito",
        dica1: "Área focada nas leis e na justiça.",
        dica2: "Começa com a letra D."
    },
    {
        numero: 22,
        categoria: "jose",
        pergunta: "Qual cargo jurídico José Américo ocupou na Paraíba?",
        resposta: "Procurador",
        dica1: "Cargo do Ministério Público / Advocacia Pública.",
        dica2: "Começa com a letra P."
    },
    {
        numero: 23,
        categoria: "jose",
        pergunta: "Qual cargo José Américo ocupou no governo federal?",
        resposta: "Ministro",
        dica1: "Auxiliar direto do Presidente da República.",
        dica2: "Chefe de ministério."
    },
    {
        numero: 24,
        categoria: "jose",
        pergunta: "Qual cargo político José Américo exerceu representando a Paraíba?",
        resposta: "Senador",
        dica1: "Membro da câmara alta do Poder Legislativo.",
        dica2: "Começa com S."
    },
    {
        numero: 25,
        categoria: "jose",
        pergunta: "Qual cargo José Américo ocupou no governo da Paraíba?",
        resposta: "Governador",
        dica1: "Chefe executivo estadual.",
        dica2: "Começa com a letra G."
    },
    {
        numero: 26,
        categoria: "jose",
        pergunta: "José Américo chegou a ser candidato a qual cargo máximo do Brasil?",
        resposta: "Presidente",
        dica1: "Chefe supremo de Estado e de Governo.",
        dica2: "Começa com P."
    },
    {
        numero: 27,
        categoria: "jose",
        pergunta: "Qual instituição literária brasileira recebeu José Américo como membro? (Sigla)",
        resposta: "ABL",
        dica1: "Academia Brasileira de Letras.",
        dica2: "Possui 3 letras."
    },
    {
        numero: 28,
        categoria: "jose",
        pergunta: "Qual número de cadeira José Américo ocupou na Academia Brasileira de Letras?",
        resposta: "38",
        dica1: "Número entre 30 e 40.",
        dica2: "Trinta e oito."
    },
    {
        numero: 29,
        categoria: "jose",
        pergunta: "Com quantos anos José Américo de Almeida faleceu?",
        resposta: "93",
        dica1: "Viveu mais de 9 décadas.",
        dica2: "Noventa e três."
    },
    {
        numero: 30,
        categoria: "jose",
        pergunta: "Quem foi a esposa de José Américo de Almeida?",
        resposta: "Alice",
        dica1: "Nome feminino com 5 letras.",
        dica2: "Inicia com a letra A."
    },
    {
        numero: 31,
        categoria: "jose",
        pergunta: "Qual é o nome do espaço que guarda os documentos oficiais de ex-gestores do estado?",
        resposta: "Arquivo",
        dica1: "Local de guarda documental histórica.",
        dica2: "Começa com A e possui 7 letras."
    },
    {
        numero: 32,
        categoria: "jose",
        pergunta: "Quem atuou como secretária particular de José Américo durante os últimos anos de sua vida?",
        resposta: "Lourdinha Luna",
        dica1: "Nome composto pela palavra Lourdinha.",
        dica2: "O sobrenome é Luna."
    }
];

/* =========================================================
   2. CONFIGURAÇÕES E ESTADO DO JOGO
========================================================= */
const MAX_TENTATIVAS = 6;
const PONTUACAO_INICIAL = 50;
const CUSTO_DICA = 20;

let perguntaAtual = null;
let categoriaAtual = "biblioteca";
let tentativaAtual = "";
let numeroTentativa = 0;
let pontuacao = PONTUACAO_INICIAL;
let sequencia = 0;
let dica1Usada = false;
let dica2Usada = false;
let jogoFinalizado = false;

/* =========================================================
   3. ELEMENTOS DA INTERFACE (DOM)
========================================================= */
const tabuleiro = document.getElementById("tabuleiro");
const teclado = document.getElementById("teclado");
const pergunta = document.getElementById("pergunta");
const numeroPergunta = document.getElementById("numeroPergunta");
const tentativas = document.getElementById("tentativas");
const pontuacaoElemento = document.getElementById("pontuacao");
const sequenciaElemento = document.getElementById("sequencia");
const mensagem = document.getElementById("mensagem");

const dica1 = document.getElementById("dica1");
const dica2 = document.getElementById("dica2");
const textoDica1 = document.getElementById("textoDica1");
const textoDica2 = document.getElementById("textoDica2");

const resultado = document.getElementById("resultado");
const resultadoIcone = document.getElementById("resultadoIcone");
const resultadoTitulo = document.getElementById("resultadoTitulo");
const resultadoPontuacao = document.getElementById("resultadoPontuacao");
const resultadoSequencia = document.getElementById("resultadoSequencia");

const novoJogo = document.getElementById("novoJogo");
const novoJogoResultado = document.getElementById("novoJogoResultado");
const fecharResultado = document.getElementById("fecharResultado");

const botaoMenu = document.getElementById("botaoMenu");
const fecharMenu = document.getElementById("fecharMenu");
const menuCategorias = document.getElementById("menuCategorias");
const etiquetaCategoria = document.getElementById("etiquetaCategoria");
const descricaoCategoria = document.getElementById("descricaoCategoria");

// Elementos do Modal de Créditos
const modalCreditos = document.getElementById("modalCreditos");
const botaoCreditos = document.getElementById("botaoCreditos");
const fecharCreditos = document.getElementById("fecharCreditos");
const okCreditos = document.getElementById("okCreditos");

/* =========================================================
   4. FUNÇÕES DE UTILIDADE E NORMALIZAÇÃO
========================================================= */
function normalizar(texto) {
    if (!texto) return "";
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/[^A-Z0-9]/gi, "")     // Remove espaços e pontuações
        .toUpperCase();
}

function tamanhoResposta() {
    return normalizar(perguntaAtual.resposta).length;
}

/* =========================================================
   5. SORTEIO E INICIALIZAÇÃO DO JOGO
========================================================= */
function escolherPergunta() {
    const perguntasCategoria = perguntas.filter(item => item.categoria === categoriaAtual);
    if (perguntasCategoria.length === 0) {
        return perguntas[Math.floor(Math.random() * perguntas.length)];
    }
    return perguntasCategoria[Math.floor(Math.random() * perguntasCategoria.length)];
}

function iniciarNovoJogo() {
    tentativaAtual = "";
    numeroTentativa = 0;
    pontuacao = PONTUACAO_INICIAL;
    dica1Usada = false;
    dica2Usada = false;
    jogoFinalizado = false;

    perguntaAtual = escolherPergunta();

    atualizarPergunta();
    criarTabuleiro();
    limparTeclado();
    atualizarPontuacao();
    atualizarTentativas();
    resetarDicas();
    mostrarMensagem("Digite seu palpite!");

    fecharModalResultado();
}

function atualizarPergunta() {
    pergunta.textContent = perguntaAtual.pergunta;
    numeroPergunta.textContent = perguntaAtual.numero;
}

/* =========================================================
   6. TABULEIRO DINÂMICO
========================================================= */
function criarTabuleiro() {
    tabuleiro.innerHTML = "";
    const tamanho = tamanhoResposta();

    for (let linha = 0; linha < MAX_TENTATIVAS; linha++) {
        const elementoLinha = document.createElement("div");
        elementoLinha.className = "linha";

        for (let coluna = 0; coluna < tamanho; coluna++) {
            const quadrado = document.createElement("div");
            quadrado.className = "quadrado";
            elementoLinha.appendChild(quadrado);
        }

        tabuleiro.appendChild(elementoLinha);
    }
}

function atualizarLinha() {
    const linhas = tabuleiro.querySelectorAll(".linha");
    const linha = linhas[numeroTentativa];
    if (!linha) return;

    const quadrados = linha.querySelectorAll(".quadrado");
    quadrados.forEach((quadrado, indice) => {
        const letra = tentativaAtual[indice] || "";
        quadrado.textContent = letra;

        if (letra) {
            quadrado.classList.add("preenchido");
        } else {
            quadrado.classList.remove("preenchido");
        }
    });
}

/* =========================================================
   7. ENTRADAS E VALIDAÇÕES DO JOGADOR
========================================================= */
function adicionarLetra(letra) {
    if (jogoFinalizado) return;

    const tamanho = tamanhoResposta();
    if (tentativaAtual.length >= tamanho) return;

    tentativaAtual += normalizar(letra);
    atualizarLinha();
    vibrar(10);
}

function apagarLetra() {
    if (jogoFinalizado) return;
    tentativaAtual = tentativaAtual.slice(0, -1);
    atualizarLinha();
}

function enviarPalavra() {
    if (jogoFinalizado) return;

    const tamanho = tamanhoResposta();

    if (tentativaAtual.length < tamanho) {
        mostrarMensagem(`A palavra precisa ter ${tamanho} letras!`);
        tremerLinha();
        return;
    }

    verificarTentativa();
}

function verificarTentativa() {
    const resposta = normalizar(perguntaAtual.resposta);
    const tentativa = normalizar(tentativaAtual);

    const linha = tabuleiro.querySelectorAll(".linha")[numeroTentativa];
    const quadrados = linha.querySelectorAll(".quadrado");

    const letrasDisponiveis = resposta.split("");
    const estados = new Array(tentativa.length).fill("");

    // 1. Posições corretas (Verde)
    for (let i = 0; i < tentativa.length; i++) {
        if (tentativa[i] === resposta[i]) {
            estados[i] = "correta";
            letrasDisponiveis[i] = null;
        }
    }

    // 2. Posições incorretas / ausentes
    for (let i = 0; i < tentativa.length; i++) {
        if (estados[i] === "correta") continue;

        const indice = letrasDisponiveis.indexOf(tentativa[i]);
        if (indice !== -1) {
            estados[i] = "presente";
            letrasDisponiveis[indice] = null;
        } else {
            estados[i] = "ausente";
        }
    }

    estados.forEach((estado, indice) => {
        setTimeout(() => {
            quadrados[indice].classList.add(estado);
        }, indice * 90);
    });

    atualizarTeclado(tentativa, estados);
    numeroTentativa++;
    atualizarTentativas();

    if (tentativa === resposta) {
        finalizarVitoria();
        return;
    }

    if (numeroTentativa >= MAX_TENTATIVAS) {
        finalizarDerrota();
        return;
    }

    tentativaAtual = "";
}

/* =========================================================
   8. DICAS E PONTUAÇÃO
========================================================= */
function atualizarPontuacao() {
    pontuacaoElemento.textContent = pontuacao;
    
    if (pontuacao < CUSTO_DICA) {
        if (!dica1Usada) dica1.disabled = true;
        if (!dica2Usada) dica2.disabled = true;
    }
}

function usarDica(numero) {
    if (jogoFinalizado) return;

    if (pontuacao < CUSTO_DICA) {
        mostrarMensagem("Pontos insuficientes para revelar a dica!");
        return;
    }

    if (numero === 1 && !dica1Usada) {
        dica1Usada = true;
        pontuacao -= CUSTO_DICA;
        textoDica1.textContent = perguntaAtual.dica1;
        textoDica1.classList.add("visivel");
        dica1.classList.add("usada");
        dica1.disabled = true;
        dica1.innerHTML = `✓ DICA 1 REVELADA`;
    } else if (numero === 2 && !dica2Usada) {
        dica2Usada = true;
        pontuacao -= CUSTO_DICA;
        textoDica2.textContent = perguntaAtual.dica2;
        textoDica2.classList.add("visivel");
        dica2.classList.add("usada");
        dica2.disabled = true;
        dica2.innerHTML = `✓ DICA 2 REVELADA`;
    }

    atualizarPontuacao();
    mostrarMensagem(`💡 Dica revelada (-${CUSTO_DICA} pontos)`);
    vibrar(25);
}

function resetarDicas() {
    textoDica1.textContent = "";
    textoDica2.textContent = "";
    textoDica1.classList.remove("visivel");
    textoDica2.classList.remove("visivel");

    dica1.classList.remove("usada");
    dica2.classList.remove("usada");
    dica1.disabled = false;
    dica2.disabled = false;

    dica1.innerHTML = `💡 DICA 1 <span class="custo-dica">Revelar (-20 pontos)</span>`;
    dica2.innerHTML = `💡 DICA 2 <span class="custo-dica">Revelar (-20 pontos)</span>`;
}

/* =========================================================
   9. TECLADO E INTERAÇÕES
========================================================= */
function atualizarTeclado(tentativa, estados) {
    const teclas = teclado.querySelectorAll(".tecla");

    tentativa.split("").forEach((letra, indice) => {
        const estado = estados[indice];

        teclas.forEach(tecla => {
            if (tecla.dataset.letra !== letra) return;

            if (estado === "correta") {
                tecla.classList.remove("presente", "ausente");
                tecla.classList.add("correta");
            } else if (estado === "presente" && !tecla.classList.contains("correta")) {
                tecla.classList.remove("ausente");
                tecla.classList.add("presente");
            } else if (estado === "ausente" && !tecla.classList.contains("correta") && !tecla.classList.contains("presente")) {
                tecla.classList.add("ausente");
            }
        });
    });
}

function limparTeclado() {
    const teclas = teclado.querySelectorAll(".tecla");
    teclas.forEach(tecla => {
        tecla.classList.remove("correta", "presente", "ausente");
    });
}

/* =========================================================
   10. FINALIZAÇÃO DA PARTIDA
========================================================= */
function finalizarVitoria() {
    jogoFinalizado = true;
    sequencia++;
    sequenciaElemento.textContent = sequencia;

    mostrarMensagem("🎉 Excelente! Você acertou!");
    animacaoVitoria();
    vibrar([40, 60, 40, 60, 100]);

    setTimeout(() => {
        mostrarResultado(true);
    }, 1200);
}

function finalizarDerrota() {
    jogoFinalizado = true;
    sequencia = 0;
    sequenciaElemento.textContent = sequencia;

    mostrarMensagem(`Fim de jogo! A resposta era: ${perguntaAtual.resposta}`);

    setTimeout(() => {
        mostrarResultado(false);
    }, 1000);
}

function animacaoVitoria() {
    const linhaVitoriosa = tabuleiro.querySelectorAll(".linha")[numeroTentativa - 1];
    if (!linhaVitoriosa) return;

    const quadrados = linhaVitoriosa.querySelectorAll(".quadrado");
    quadrados.forEach((quadrado, indice) => {
        setTimeout(() => {
            quadrado.animate([
                { transform: 'translateY(0)' },
                { transform: 'translateY(-14px)' },
                { transform: 'translateY(0)' }
            ], { duration: 400 });
        }, indice * 80);
    });

    criarConfetes();
}

function criarConfetes() {
    for (let i = 0; i < 60; i++) {
        const confete = document.createElement("div");
        confete.textContent = Math.random() > 0.5 ? "◆" : "●";
        confete.style.position = "fixed";
        confete.style.left = Math.random() * 100 + "%";
        confete.style.top = "-20px";
        confete.style.zIndex = "2000";
        confete.style.fontSize = (12 + Math.random() * 10) + "px";
        confete.style.color = Math.random() > 0.5 ? "#b5121b" : "#f59e0b";
        confete.style.pointerEvents = "none";

        document.body.appendChild(confete);

        const animacao = confete.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(105vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 1500,
            easing: 'ease-out'
        });

        animacao.onfinish = () => confete.remove();
    }
}

function mostrarResultado(venceu) {
    if (venceu) {
        resultadoIcone.textContent = "🏆";
        resultadoTitulo.textContent = "Você Venceu!";
        resultadoPontuacao.textContent = pontuacao;
    } else {
        resultadoIcone.textContent = "📖";
        resultadoTitulo.textContent = "Não foi desta vez!";
        resultadoPontuacao.textContent = 0;
    }

    resultadoSequencia.textContent = sequencia;
    resultado.classList.add("visivel");
}

function fecharModalResultado() {
    resultado.classList.remove("visivel");
}

/* =========================================================
   11. AUXILIARES E EVENTOS
========================================================= */
function atualizarTentativas() {
    tentativas.textContent = numeroTentativa;
}

function mostrarMensagem(texto) {
    mensagem.textContent = texto;
    mensagem.classList.remove("aparecer");
    void mensagem.offsetWidth;
    mensagem.classList.add("aparecer");
}

function tremerLinha() {
    const linhas = tabuleiro.querySelectorAll(".linha");
    const linha = linhas[numeroTentativa];
    if (!linha) return;

    linha.classList.remove("erro");
    void linha.offsetWidth;
    linha.classList.add("erro");
}

function vibrar(padrao) {
    if ("vibrate" in navigator) {
        navigator.vibrate(padrao);
    }
}

function trocarCategoria(categoria) {
    categoriaAtual = categoria;

    document.querySelectorAll(".categoria").forEach(botao => {
        if (botao.dataset.categoria) {
            botao.classList.toggle("ativa", botao.dataset.categoria === categoria);
        }
    });

    if (categoria === "biblioteca") {
        etiquetaCategoria.textContent = "BIBLIOTECA";
        descricaoCategoria.textContent = "Teste seus conhecimentos sobre a Biblioteca Durmeval Trigueiro Mendes.";
    } else {
        etiquetaCategoria.textContent = "JOSÉ AMÉRICO";
        descricaoCategoria.textContent = "Teste seus conhecimentos sobre a vida e obra de José Américo de Almeida.";
    }

    iniciarNovoJogo();
    fecharMenuSidebar();
}

function abrirMenuSidebar() { menuCategorias.classList.add("aberto"); }
function fecharMenuSidebar() { menuCategorias.classList.remove("aberto"); }

function abrirCreditos(e) {
    if (e) e.stopPropagation();
    fecharMenuSidebar();
    if (modalCreditos) modalCreditos.classList.add("visivel");
}

function fecharModalCreditos() {
    if (modalCreditos) modalCreditos.classList.remove("visivel");
}

// Listeners do Teclado Virtual
teclado.addEventListener("click", event => {
    const tecla = event.target.closest(".tecla");
    if (!tecla) return;

    if (tecla.dataset.letra) adicionarLetra(tecla.dataset.letra);
    if (tecla.dataset.acao === "apagar") apagarLetra();
    if (tecla.dataset.acao === "enviar") enviarPalavra();
});

// Listeners do Teclado Físico
document.addEventListener("keydown", event => {
    if (jogoFinalizado) return;

    if (event.key === "Enter") {
        enviarPalavra();
        return;
    }
    if (event.key === "Backspace") {
        apagarLetra();
        return;
    }
    if (/^[a-zA-ZÀ-ÿ0-9]$/.test(event.key)) {
        adicionarLetra(event.key);
    }
});

// Listeners dos Botões da Interface
dica1.addEventListener("click", () => usarDica(1));
dica2.addEventListener("click", () => usarDica(2));
novoJogo.addEventListener("click", iniciarNovoJogo);
novoJogoResultado.addEventListener("click", iniciarNovoJogo);
fecharResultado.addEventListener("click", fecharModalResultado);
botaoMenu.addEventListener("click", abrirMenuSidebar);
fecharMenu.addEventListener("click", fecharMenuSidebar);

// Listeners do Modal de Créditos
if (botaoCreditos) botaoCreditos.addEventListener("click", abrirCreditos);
if (fecharCreditos) fecharCreditos.addEventListener("click", fecharModalCreditos);
if (okCreditos) okCreditos.addEventListener("click", fecharModalCreditos);

// Evento dos botões de troca de categoria (filtrando para não capturar o de créditos)
document.querySelectorAll(".categoria").forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.id === "botaoCreditos") return; // Ignora o botão de créditos
        if (botao.dataset.categoria) {
            trocarCategoria(botao.dataset.categoria);
        }
    });
});

// Inicialização Automatizada ao carregar página
iniciarNovoJogo();