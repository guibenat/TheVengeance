const ENIGMAS = [
  {
    codigo: 'charada01',
    pergunta:
      '<charada01> Não tenho asas, mas domino os céus de concreto. Não sou fantasma, mas nasci da sombra de um beco após o som de dois disparos. O que eu sou?',
    respostas: ['batman', 'o batman', 'bruce wayne'],
    dica: 'O Cavaleiro das Trevas que vigia Gotham City.',
    identidade: 'IDENTIDADE 01/05 DECIFRADA: BRUCE WAYNE [BATMAN]',
  },
  {
    codigo: 'charada02',
    pergunta:
      '<charada02> Minha pele foi pintada pela química e meu sorriso foi esculpido pela loucura. Não busco dinheiro nem poder, apenas ver Gotham arder em caos. Quem sou eu?',
    respostas: ['coringa', 'o coringa', 'joker', 'arthur fleck'],
    dica: 'O Palhaço Príncipe do Crime.',
    identidade: 'IDENTIDADE 02/05 DECIFRADA: ARTHUR FLECK [CORINGA]',
  },
  {
    codigo: 'charada03',
    pergunta:
      '<charada03> Nasci em um beco sem saída, morri sob um pé de cabra e renasci das águas de um poço. Hoje carrego o capuz que um dia pertenceu ao meu maior inimigo. Quem sou eu?',
    respostas: ['capuz vermelho', 'o capuz vermelho', 'red hood', 'jason todd'],
    dica: 'O segundo Robin que retornou dos mortos.',
    identidade: 'IDENTIDADE 03/05 DECIFRADA: JASON TODD [CAPUZ VERMELHO]',
  },
  {
    codigo: 'charada04',
    pergunta:
      '<charada04> A alta sociedade me rejeitou pela minha aparência, então comprei o submundo inteiro. Governo a noite a partir de um salão de gelo com um guarda-chuva na mão. Quem sou eu?',
    respostas: [
      'pinguim',
      'o pinguim',
      'penguin',
      'oswald cobblepot',
      'oswald chesterfield',
    ],
    dica: 'O barão do crime dono do Iceberg Lounge.',
    identidade: 'IDENTIDADE 04/05 DECIFRADA: OSWALD COBBLEPOT [PINGUIM]',
  },
  {
    codigo: 'charada05',
    pergunta:
      '<charada05> Não uso armas de fogo nem me escondo atrás de máscaras de ferro. Minha maior arma é a pergunta que você não consegue responder. Quem sou eu?',
    respostas: [
      'charada',
      'o charada',
      'riddler',
      'edward nashton',
      'edward nygma',
    ],
    dica: 'O arquiteto deste próprio terminal.',
    identidade: 'IDENTIDADE 05/05 DECIFRADA: EDWARD NASHTON [CHARADA]',
  },
];

function normalizarTexto(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

document.addEventListener('DOMContentLoaded', () => {
  const terminalBox = document.getElementById('terminal-box');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalPrompt = document.getElementById('terminal-prompt');
  const terminalInput = document.getElementById('terminal-input');
  const enigmaTexto = document.getElementById('enigma-texto');

  const nomeSessao = sessionStorage.NOME_USUARIO || 'benasdev';
  const usuarioTerminal = normalizarTexto(nomeSessao).replace(/\s+/g, '');

  let indiceAtual = 0;

  function adicionarLinha(texto, espacoSuperior = false) {
    if (espacoSuperior) {
      terminalOutput.appendChild(document.createElement('br'));
    }
    const p = document.createElement('p');
    p.textContent = texto;
    terminalOutput.appendChild(p);
    terminalBox.scrollTop = terminalBox.scrollHeight;
  }

  function atualizarEstadoEnigma() {
    if (indiceAtual < ENIGMAS.length) {
      const atual = ENIGMAS[indiceAtual];
      terminalPrompt.textContent = `C:\\Investigador\\${usuarioTerminal}/${atual.codigo}>`;
      enigmaTexto.textContent = atual.pergunta;
    } else {
      terminalPrompt.textContent = `C:\\Investigador\\${usuarioTerminal}/root>`;
      enigmaTexto.textContent =
        '<SISTEMA> TODAS AS 05 IDENTIDADES FORAM REVELADAS. VOCÊ PROVOU SER DIGNO DE GOTHAM. DIGITE "REINICIAR" PARA JOGAR NOVAMENTE OU "EXIT" PARA SAIR.';
    }
  }

  terminalBox.addEventListener('click', () => {
    terminalInput.focus();
  });

  terminalInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;

    const entradaOriginal = terminalInput.value;
    const comando = normalizarTexto(entradaOriginal);
    const promptAtual = terminalPrompt.textContent;

    terminalInput.value = '';
    adicionarLinha(`${promptAtual} ${entradaOriginal}`, true);

    if (!comando) return;

    if (comando === 'exit') {
      adicionarLinha('> ENCERRANDO CONEXÃO COM ARKHAM TERMINAL...');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 700);
      return;
    }

    if (comando === 'clear' || comando === 'cls') {
      terminalOutput.innerHTML = '';
      return;
    }

    if (comando === 'help' || comando === 'ajuda') {
      adicionarLinha('> COMANDOS DISPONÍVEIS:');
      adicionarLinha('  - [RESPOSTA]  : Submete o código para decifrar o enigma atual');
      adicionarLinha('  - DICA        : Exibe uma pista sobre a identidade oculta');
      adicionarLinha('  - CLEAR       : Limpa o histórico do terminal');
      adicionarLinha('  - REINICIAR   : Reinicia o protocolo desde a charada01');
      adicionarLinha('  - EXIT        : Retorna para a página inicial');
      return;
    }

    if (comando === 'reiniciar') {
      indiceAtual = 0;
      adicionarLinha('> PROTOCOLO REINICIADO. RECARREGANDO ENIGMAS...');
      atualizarEstadoEnigma();
      return;
    }

    if (indiceAtual >= ENIGMAS.length) {
      adicionarLinha(
        '> COFRE JÁ DESBLOQUEADO. DIGITE "REINICIAR" OU "EXIT".'
      );
      return;
    }

    const enigmaAtual = ENIGMAS[indiceAtual];

    if (comando === 'dica') {
      adicionarLinha(`[DICA] ${enigmaAtual.dica}`);
      return;
    }

    if (enigmaAtual.respostas.includes(comando)) {
      adicionarLinha(`[ACESSO CONCEDIDO] ${enigmaAtual.identidade}`);
      indiceAtual++;

      if (indiceAtual === ENIGMAS.length) {
        adicionarLinha(
          '[COFRE ABERTO] TODAS AS 05 IDENTIDADES FORAM IDENTIFICADAS COM SUCESSO.'
        );
      }

      atualizarEstadoEnigma();
    } else {
      adicionarLinha(
        '[ACESSO NEGADO] CÓDIGO INCORRETO. TENTE NOVAMENTE OU DIGITE "DICA".'
      );
    }
  });

  atualizarEstadoEnigma();
});