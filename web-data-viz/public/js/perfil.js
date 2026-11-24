const AVATAR_PADRAO = 'assets/icon/avatar-charada.png';

function mostrarFeedback(texto, erro = false) {
  const feedbackEl = document.getElementById('perfil-feedback');
  if (!feedbackEl) return;

  feedbackEl.textContent = texto;
  feedbackEl.style.color = erro ? '#e72b29' : '#3ea63b';

  setTimeout(() => {
    feedbackEl.textContent = '';
  }, 3500);
}

function atualizarImagensAvatar(novaUrl) {
  const avatarGrande = document.getElementById('perfil-avatar-grande');
  const avatarHeader = document.getElementById('nav-usuario-avatar');

  if (avatarGrande) avatarGrande.src = novaUrl;
  if (avatarHeader) avatarHeader.src = novaUrl;

  document.querySelectorAll('.icon-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.img === novaUrl);
  });
}

async function salvarCampoNoBanco(dadosAtualizados) {
  const idUsuario = sessionStorage.ID_USUARIO;

  // Atualiza sempre no sessionStorage para refletir imediatamente nas outras telas
  if (dadosAtualizados.email !== undefined) {
    sessionStorage.EMAIL_USUARIO = dadosAtualizados.email;
  }
  if (dadosAtualizados.descricao !== undefined) {
    sessionStorage.DESCRICAO_USUARIO = dadosAtualizados.descricao;
  }
  if (dadosAtualizados.imagemUrlPerfil !== undefined) {
    sessionStorage.IMAGEM_PERFIL = dadosAtualizados.imagemUrlPerfil;
  }

  // Se houver sessão ativa no back-end Node.js, envia o PUT para a tabela usuario
  if (!idUsuario) return;

  try {
    const resposta = await fetch(`/usuarios/atualizar/${idUsuario}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dadosAtualizados),
    });

    if (!resposta.ok) {
      throw new Error('Falha ao atualizar no servidor');
    }
  } catch (erro) {
    console.warn('Atualizado localmente na sessão:', erro);
  }
}

function carregarPerfil() {
  const nome = sessionStorage.NOME_USUARIO || 'BENATTE';
  const email = sessionStorage.EMAIL_USUARIO || 'Benasdev@gmail.com';
  const descricao =
    sessionStorage.DESCRICAO_USUARIO ||
    document.getElementById('perfil-descricao').value;
  const imagemPerfil = sessionStorage.IMAGEM_PERFIL || AVATAR_PADRAO;

  document.getElementById('perfil-nome').textContent = nome;
  document.getElementById('nav-usuario-nome').textContent = nome;
  document.getElementById('perfil-email').value = email;
  document.getElementById('perfil-descricao').value = descricao;

  atualizarImagensAvatar(imagemPerfil);
}

document.addEventListener('DOMContentLoaded', () => {
  /* ===== 1. TROCAR DESCRIÇÃO ===== */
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
      const novaDescricao = txtDescricao.value.trim();
      txtDescricao.setAttribute('readonly', true);
      txtDescricao.classList.remove('editavel');
      btnEditarDesc.textContent = 'Trocar';
      btnEditarDesc.classList.remove('salvando');

      await salvarCampoNoBanco({ descricao: novaDescricao });
      mostrarFeedback('Descrição atualizada com sucesso!');
    }
  });

  /* ===== 2. TROCAR E-MAIL ===== */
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

      await salvarCampoNoBanco({ email: novoEmail });
      mostrarFeedback('E-mail atualizado com sucesso!');
    }
  });

  /* ===== 3. TROCAR SENHA ===== */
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

      await salvarCampoNoBanco({ senha: novaSenha });
      mostrarFeedback('Senha alterada com sucesso!');
    }
  });

  /* ===== 4. TROCAR ÍCONE DO PERFIL ===== */
  document.querySelectorAll('.icon-btn').forEach((botao) => {
    botao.addEventListener('click', async () => {
      const novaImagem = botao.dataset.img;
      atualizarImagensAvatar(novaImagem);

      await salvarCampoNoBanco({ imagemUrlPerfil: novaImagem });
      mostrarFeedback('Ícone de perfil atualizado!');
    });
  });

  /* ===== 5. BOTÃO EXIT (LOGOUT) ===== */
  document.getElementById('btn-exit').addEventListener('click', () => {
    sessionStorage.clear();
    window.location.href = 'login.html';
  });
});