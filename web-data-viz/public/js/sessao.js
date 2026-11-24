// sessão
function validarSessao() {
    var email = sessionStorage.EMAIL_USUARIO;
    var nome = sessionStorage.NOME_USUARIO;
    var b_usuario = document.getElementById("b_usuario");

    if (email != null && nome != null) {
        b_usuario.innerHTML = nome;
    } else {
        window.location = "./login.html";
    }
}

function limparSessao() {
    sessionStorage.clear();
    window.location = "./login.html";
}

// carregamento (loading)
function aguardar() {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "flex";
}

function finalizarAguardar(texto) {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "none";

    var divErrosLogin = document.getElementById("div_erros_login");
    if (texto) {
        divErrosLogin.style.display = "flex";
        divErrosLogin.innerHTML = texto;
    }
}

function verificarSessaoHeader() {
  const nome = sessionStorage.NOME_USUARIO;
  const avatar = sessionStorage.IMAGEM_PERFIL || 'assets/personagens/resultRiddler.png';
  const authContainer = document.querySelector('.navbar .auth-links');

  if (!authContainer) return;

  if (nome) {
    authContainer.innerHTML = `
      <a href="perfil.html" class="user-badge">
        <img id="nav-usuario-avatar" src="${avatar}" alt="Avatar" />
        <span id="nav-usuario-nome">${nome}</span>
      </a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', verificarSessaoHeader);
