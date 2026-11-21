const PERSONAGENS = {
  batman: {
    titulo: 'BATMAN',
    tag: 'BATMAN',
    logo: 'assets/imgs/logo-batman.png',
    poster: 'assets/imgs/poster-batman.png',
    corIcone: '#e72b29',
    campos: [
      {
        label: 'Nome',
        valor: 'Bruce Wayne',
      },
      {
        label: 'Habilidades e Recursos',
        valor:
          'Intelecto nível gênio, mestre em mais de 127 artes marciais, maior detetive do mundo, táticas de furtividade, psicologia do medo, equipamentos de alta tecnologia e fortuna das Indústrias Wayne.',
      },
      {
        label: 'Primeira aparição',
        valor: 'DETECTIVE COMICS #27, 1939',
      },
      {
        label: 'History',
        valor:
          'Após presenciar o assassinato de seus pais ainda criança no Beco do Crime, Bruce Wayne jurou dedicar sua vida a livrar Gotham City do crime. Sem superpoderes, treinou corpo e mente ao limite humano e adotou o manto do morcego para transformar o medo em sua maior arma.',
      },
    ],
    aparicoes: [
      {
        titulo: 'ANO UM',
        img: 'assets/imgs/aparicao-batman-1.png',
      },
      {
        titulo: 'O LONGO DIA DAS BRUXAS',
        img: 'assets/imgs/aparicao-batman-2.png',
      },
      {
        titulo: 'O CAVALEIRO DAS TREVAS',
        img: 'assets/imgs/aparicao-batman-3.png',
      },
    ],
  },

  robin: {
    titulo: 'Robin',
    tag: 'robin',
    logo: 'assets/imgs/logo-robin.png',
    poster: 'assets/imgs/poster-robin.png',
    corIcone: '#e72b29',
    campos: [
      {
        label: 'Principais Membros',
        valor:
          'Alfred Pennyworth, Dick Grayson (Asa Noturna), Jason Todd (Capuz Vermelho), Tim Drake (Robin Vermelho), Damian Wayne (Robin) e Barbara Gordon (Oráculo / Batgirl).',
      },
      {
        label: 'Especialidades',
        valor:
          'Trabalho em equipe coordenado, acrobacia de elite, investigação digital, combate corpo a corpo, suporte tático e proteção dos bairros de Gotham.',
      },
      {
        label: 'Primeira formação',
        valor: 'DETECTIVE COMICS #38, 1940 (ESTREIA DE ROBIN)',
      },
      {
        label: 'History',
        valor:
          'Embora tenha começado sua cruzada como um vigilante solitário, Bruce Wayne construiu ao longo dos anos uma verdadeira família de aliados que compartilham seu senso de justiça e o impedem de se perder completamente na escuridão.',
      },
    ],
    aparicoes: [
      {
        titulo: 'MORTE EM FAMÍLIA',
        img: 'assets/imgs/aparicao-robin-1.png',
      },
      {
        titulo: 'SOB O CAPUZ VERMELHO',
        img: 'assets/imgs/aparicao-robin-2.png',
      },
      {
        titulo: 'BATMAN & ROBIN',
        img: 'assets/imgs/aparicao-robin-3.png',
      },
    ],
  },

  joker: {
    titulo: 'JOKER',
    tag: 'JOKER',
    logo: 'assets/imgs/logo-joker.png',
    poster: 'assets/imgs/poster-joker.png',
    corIcone: '#3ea63b',
    campos: [
      {
        label: 'Nome',
        valor: 'Athur Flecky',
      },
      {
        label: 'Crimes',
        valor:
          'Homicídio em massa, tortura, bioterrorismo, sequestro, cárcere privado, envenenamento, assalto à mão armada, extorsão, incêndio criminoso, destruição de propriedade, porte ilegal de explosivos, associação criminosa e fuga de prisão.',
      },
      {
        label: 'Primeira aparição',
        valor: 'BATMAN #1, 1940',
      },
      {
        label: 'History',
        valor:
          'Outrora um comediante fracassado em Gotham, caiu em um tanque químico durante um assalto frustrado. O acidente embranqueceu sua pele, tingiu seus cabelos de verde e destruiu sua sanidade. Como o Coringa, virou o maior arqui-inimigo de Batman, espalhando caos e anarquia com humor sádico.',
      },
    ],
    aparicoes: [
      {
        titulo: 'A PIADA MORTAL',
        img: 'assets/imgs/aparicao-joker-1.png',
      },
      {
        titulo: 'UMA MORTE EM FAMÍLIA',
        img: 'assets/imgs/aparicao-joker-2.png',
      },
      {
        titulo: 'BATMAN #1, 1940',
        img: 'assets/imgs/aparicao-joker-3.png',
      },
    ],
  },

  riddler: {
    titulo: 'RIDDLER',
    tag: 'RIDDLER',
    logo: 'assets/imgs/logo-riddler.png',
    poster: 'assets/imgs/poster-riddler.png',
    corIcone: '#3ea63b',
    campos: [
      {
        label: 'Nome',
        valor: 'Edward Nashton (Edward Nygma)',
      },
      {
        label: 'Crimes',
        valor:
          'Sequestro, extorsão, terrorismo doméstico, sabotagem cibernética, homicídio premeditado, invasão de sistemas governamentais, chantagem e conspiração criminosa.',
      },
      {
        label: 'Primeira aparição',
        valor: 'DETECTIVE COMICS #140, 1948',
      },
      {
        label: 'History',
        valor:
          'Obcecado por quebra-cabeças, enigmas e jogos mentais desde a infância, Edward Nashton sente uma compulsão psicológica em provar sua superioridade intelectual deixando pistas codificadas para o Batman antes de cada crime.',
      },
    ],
    aparicoes: [
      {
        titulo: 'ANO ZERO',
        img: 'assets/imgs/aparicao-riddler-1.png',
      },
      {
        titulo: 'SILÊNCIO (HUSH)',
        img: 'assets/imgs/aparicao-riddler-2.png',
      },
      {
        titulo: 'THE BATMAN (2022)',
        img: 'assets/imgs/aparicao-riddler-3.png',
      },
    ],
  },

  penguin: {
    titulo: 'PENGUIN',
    tag: 'PENGUIN',
    logo: 'assets/imgs/logo-penguin.png',
    poster: 'assets/imgs/poster-penguin.png',
    corIcone: '#3ea63b',
    campos: [
      {
        label: 'Nome',
        valor: 'Oswald Chesterfield Cobblepot',
      },
      {
        label: 'Crimes',
        valor:
          'Lavagem de dinheiro, tráfico de armas, contrabando, extorsão, corrupção de agentes públicos, fraude fiscal, associação mafiosa e homicídio sob encomenda.',
      },
      {
        label: 'Primeira aparição',
        valor: 'DETECTIVE COMICS #58, 1941',
      },
      {
        label: 'History',
        valor:
          'Rejeitado pela alta sociedade de Gotham por sua aparência e marcado pelo declínio da família Cobblepot, Oswald ergueu um império no submundo a partir do Iceberg Lounge, tornando-se o principal barão do crime organizado da cidade.',
      },
    ],
    aparicoes: [
      {
        titulo: 'DOR E PRECONCEITO',
        img: 'assets/imgs/aparicao-penguin-1.png',
      },
      {
        titulo: 'TERRA DE NINGUÉM',
        img: 'assets/imgs/aparicao-penguin-2.png',
      },
      {
        titulo: 'DETECTIVE COMICS #58',
        img: 'assets/imgs/aparicao-penguin-3.png',
      },
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('news-track');
  const bars = document.querySelectorAll('.news-bars .bar');
  const counter = document.getElementById('news-counter');
  const cards = document.querySelectorAll('.news-card');

  if (track && counter && bars.length > 0) {
    function updateNewsCarousel(index) {
      counter.textContent = String(index + 1).padStart(2, '0');

      bars.forEach((bar, i) => {
        bar.classList.toggle('active', i === index);
      });

      const cardWidth = 259; 
      track.style.transform = `translateX(-${index * (cardWidth * 0.45)}px)`;
    }

    bars.forEach((bar) => {
      bar.addEventListener('click', () => {
        const index = Number(bar.getAttribute('data-index'));
        updateNewsCarousel(index);
      });
    });

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        if (index < bars.length) {
          updateNewsCarousel(index);
        }
      });
    });
  }

  const wrapper = document.getElementById('personagem-wrapper');
  const botoes = document.querySelectorAll('.seletor-item');

  const charLogo = document.getElementById('char-logo');
  const posterTitulo = document.getElementById('poster-titulo');
  const posterImg = document.getElementById('poster-img');
  const posterTag = document.getElementById('poster-tag');
  const aparicoesGrid = document.getElementById('aparicoes-grid');
  const icones = document.querySelectorAll('.dossie-icone');

  function renderizarPersonagem(chave) {
    const dados = PERSONAGENS[chave];
    if (!dados || !wrapper) return;

    wrapper.classList.add('trocando');

    setTimeout(() => {
      charLogo.src = dados.logo;
      charLogo.alt = `Logo ${dados.titulo}`;

      posterTitulo.textContent = dados.titulo;
      posterImg.src = dados.poster;
      posterImg.alt = dados.titulo;
      posterTag.textContent = dados.tag;

      icones.forEach((icone) => {
        icone.style.color = dados.corIcone;
      });

      dados.campos.forEach((campo, index) => {
        const labelEl = document.getElementById(`label-campo-${index + 1}`);
        const valorEl = document.getElementById(`valor-campo-${index + 1}`);
        if (labelEl && valorEl) {
          labelEl.textContent = campo.label;
          valorEl.textContent = campo.valor;
        }
      });

      aparicoesGrid.innerHTML = dados.aparicoes
        .map(
          (item) => `
            <article class="aparicao-card">
              <img src="${item.img}" alt="${item.titulo}" />
              <span>${item.titulo}</span>
            </article>
          `
        )
        .join('');

      botoes.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.char === chave);
      });

      wrapper.classList.remove('trocando');
    }, 150);
  }

  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      renderizarPersonagem(botao.dataset.char);
    });
  });

  document.querySelectorAll('[data-select-char]').forEach((link) => {
    link.addEventListener('click', () => {
      const charEscolhido = link.getAttribute('data-select-char');
      renderizarPersonagem(charEscolhido);
    });
  });

  renderizarPersonagem('joker');
});