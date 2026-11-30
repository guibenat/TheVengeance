const AVATAR_PADRAO = 'assets/personagens/resultRiddler.png';
let avatarSelecionado = AVATAR_PADRAO;

// Verificação de erros
function mostrarFeedback(texto, erro = false) {
  const feedbackEl = document.getElementById('perfil-feedback');
  if (!feedbackEl) return;

  feedbackEl.textContent = texto;
  feedbackEl.style.color = erro ? '#e72b29' : '#3ea63b';

  setTimeout(() => {
    feedbackEl.textContent = '';
  }, 3500);
}

// Atualiza imagem do avatar em tempo real, buscando pela nova url comparando se é igual a atual ou não
function atualizarImagensAvatar(novaUrl) {
  avatarSelecionado = novaUrl;

  const avatarGrande = document.getElementById('perfil-avatar-grande');
  const avatarHeader = document.getElementById('nav-usuario-avatar');

  if (avatarGrande) avatarGrande.src = novaUrl;
  if (avatarHeader) avatarHeader.src = novaUrl;

  document.querySelectorAll('.icon-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.img === novaUrl);
  });
}

// função assincrona que atualizara os dados guardados no localstorage par ao banco, 
// usaremos a requisição PUT para atualizar dados
// const payload é transformado em JSON para trafegar pela rede
async function enviarDadosParaBanco(novaSenha = null) {
  const idUsuario = sessionStorage.ID_USUARIO;

  const nome = document.getElementById('perfil-nome').value.trim();
  const email = document.getElementById('perfil-email').value.trim();
  const descricao = document.getElementById('perfil-descricao').value.trim();
  const imagemUrlPerfil = avatarSelecionado;

  if (!idUsuario) {
    mostrarFeedback('Faça login para salvar no banco de dados.', true);
    return false;
  }

  const payload = {
    nome,
    email,
    descricao,
    imagemUrlPerfil,
  };

  if (novaSenha) {
    payload.senha = novaSenha;
  }

  try {
    const resposta = await fetch(`/usuarios/atualizar/${idUsuario}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.TOKEN}`,
      },
      body: JSON.stringify(payload),
    });

    if (!resposta.ok) {
      throw new Error('Erro ao salvar no banco de dados');
    }

    sessionStorage.NOME_USUARIO = nome;
    sessionStorage.EMAIL_USUARIO = email;
    sessionStorage.DESCRICAO_USUARIO = descricao;
    sessionStorage.IMAGEM_PERFIL = imagemUrlPerfil;

    const navNome = document.getElementById('nav-usuario-nome');
    if (navNome) navNome.textContent = nome;
    return true;
  } catch (erro) {
    console.error(erro);
    mostrarFeedback('Erro ao conectar com o banco de dados.', true);
    return false;
  }
}

// função que carrega o perfil, se o usuario não estiver logado, será redirecionado para a tela de login
function carregarPerfil() {
  const idUsuario = sessionStorage.ID_USUARIO;

  if (!idUsuario) {
    window.location.href = 'login.html';
    return;
  }

  const nome = sessionStorage.NOME_USUARIO;
  const email = sessionStorage.EMAIL_USUARIO;
  const descricao =
    sessionStorage.DESCRICAO_USUARIO &&
    sessionStorage.DESCRICAO_USUARIO !== 'null'
      ? sessionStorage.DESCRICAO_USUARIO
      : 'Sem descrição.';
  const imagemPerfil =
    sessionStorage.IMAGEM_PERFIL &&
    sessionStorage.IMAGEM_PERFIL !== 'null'
      ? sessionStorage.IMAGEM_PERFIL
      : AVATAR_PADRAO;

  document.getElementById('perfil-nome').value = nome;
  const navNomeHeader = document.getElementById('nav-usuario-nome');
  if (navNomeHeader) navNomeHeader.textContent = nome;
  document.getElementById('perfil-email').value = email;
  document.getElementById('perfil-descricao').value = descricao;

  atualizarImagensAvatar(imagemPerfil);
}


// Começa após o carregamento do html
document.addEventListener('DOMContentLoaded', () => {
  // Função de atualizar Nome
  const btnTrocarNome = document.getElementById('btn-trocar-nome');
  const inputNome = document.getElementById('perfil-nome');

  btnTrocarNome.addEventListener('click', async () => {
    const estaReadonly = inputNome.hasAttribute('readonly');

    if (estaReadonly) {
      inputNome.removeAttribute('readonly');
      inputNome.classList.add('editavel');
      inputNome.focus();
      btnTrocarNome.textContent = 'Salvar';
      btnTrocarNome.classList.add('salvando');
    } else {
      if (!inputNome.value.trim()) {
        mostrarFeedback('O nome não pode ficar vazio.', true);
        return;
      }

      inputNome.setAttribute('readonly', true);
      inputNome.classList.remove('editavel');
      btnTrocarNome.textContent = 'Trocar';
      btnTrocarNome.classList.remove('salvando');

      const salvou = await enviarDadosParaBanco();
      if (salvou) {
        mostrarFeedback('Nome salvo no banco de dados!');
      }
    }
  });
  
  // Função de atualizar Descrição
  const btnEditarDesc = document.getElementById('btn-editar-descricao');
  const txtDescricao = document.getElementById('perfil-descricao');

  btnEditarDesc.addEventListener('click', async () => {
    const estaReadonly = txtDescricao.hasAttribute('readonly');

    if (estaReadonly) {
      txtDescricao.removeAttribute('readonly');
      txtDescricao.classList.add('editavel');
      txtDescricao.focus();
      btnEditarDesc.textContent = 'Salvar';
      btnEditarDesc.classList.add('salvando');
    } else {
      txtDescricao.setAttribute('readonly', true);
      txtDescricao.classList.remove('editavel');
      btnEditarDesc.textContent = 'Trocar';
      btnEditarDesc.classList.remove('salvando');

      const salvou = await enviarDadosParaBanco();
      if (salvou) {
        mostrarFeedback('Descrição salva no banco de dados!');
      }
    }
  });

  // Função de atualizar Email
  const btnTrocarEmail = document.getElementById('btn-trocar-email');
  const inputEmail = document.getElementById('perfil-email');

  btnTrocarEmail.addEventListener('click', async () => {
    const estaReadonly = inputEmail.hasAttribute('readonly');

    if (estaReadonly) {
      inputEmail.removeAttribute('readonly');
      inputEmail.focus();
      btnTrocarEmail.textContent = 'Salvar';
      btnTrocarEmail.classList.add('salvando');
    } else {
      const novoEmail = inputEmail.value.trim();

      if (!novoEmail || !novoEmail.includes('@')) {
        mostrarFeedback('Digite um e-mail válido.', true);
        return;
      }

      inputEmail.setAttribute('readonly', true);
      btnTrocarEmail.textContent = 'Trocar';
      btnTrocarEmail.classList.remove('salvando');

      const salvou = await enviarDadosParaBanco();
      if (salvou) {
        mostrarFeedback('E-mail salvo no banco de dados!');
      }
    }
  });

  // Função de trocar senha
  const btnTrocarSenha = document.getElementById('btn-trocar-senha');
  const inputSenha = document.getElementById('perfil-senha');

  btnTrocarSenha.addEventListener('click', async () => {
    const estaReadonly = inputSenha.hasAttribute('readonly');

    if (estaReadonly) {
      inputSenha.removeAttribute('readonly');
      inputSenha.value = '';
      inputSenha.placeholder = 'Digite a nova senha';
      inputSenha.focus();
      btnTrocarSenha.textContent = 'Salvar';
      btnTrocarSenha.classList.add('salvando');
    } else {
      const novaSenha = inputSenha.value.trim();

      if (novaSenha.length < 6) {
        mostrarFeedback('A senha deve ter pelo menos 6 caracteres.', true);
        return;
      }

      inputSenha.setAttribute('readonly', true);
      inputSenha.value = '******';
      inputSenha.placeholder = '';
      btnTrocarSenha.textContent = 'Trocar';
      btnTrocarSenha.classList.remove('salvando');

      const salvou = await enviarDadosParaBanco(novaSenha);
      if (salvou) {
        mostrarFeedback('Senha atualizada no banco de dados!');
      }
    }
  });

  // Função de atualizar imagem
  document.querySelectorAll('.icon-btn').forEach((botao) => {
    botao.addEventListener('click', async () => {
      const novaImagem = botao.dataset.img;
      atualizarImagensAvatar(novaImagem);

      const salvou = await enviarDadosParaBanco();
      if (salvou) {
        mostrarFeedback('Foto de perfil salva no banco de dados!');
      }
    });
  });

  // sai da conta e é redirecionado para o login
  document.getElementById('btn-exit').addEventListener('click', () => {
    sessionStorage.clear();
    window.location.href = 'login.html';
  });
});