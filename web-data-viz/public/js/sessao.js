// sessão
function usuarioLogado() {
    return Boolean(sessionStorage.ID_USUARIO);
}

// Páginas que só podem ser acessas com usuário logado
var PAGINAS_PROTEGIDAS = ['dashboard', 'quiz', 'charada'];

function exigirLogin() {
    if (!usuarioLogado()) {
        window.location.replace('./login.html');
    }
}

(function protegerPaginas() {
    var segmento = window.location.pathname.split('/').pop().toLowerCase();
    var pagina = segmento.replace(/\.html?$/, '');

    if (segmento === '' || segmento === 'index') return;

    if (PAGINAS_PROTEGIDAS.indexOf(pagina) !== -1) {
        exigirLogin();
    }
})();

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
  const authContainer = document.querySelector('.navbar .auth-links');

  if (!authContainer) return;

  if (usuarioLogado() && sessionStorage.NOME_USUARIO) {
    const nome = sessionStorage.NOME_USUARIO;
    const avatar = sessionStorage.IMAGEM_PERFIL || 'assets/personagens/resultRiddler.png';

    authContainer.innerHTML = `
      <a href="perfil.html" class="user-badge">
        <img id="nav-usuario-avatar" src="${avatar}" alt="Avatar" />
        <span id="nav-usuario-nome">${nome}</span>
      </a>
    `;
  } else {
    authContainer.innerHTML = `
      <a href="login.html">LOG-IN</a>
      <a href="cadastro.html">LOG-OUT</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', verificarSessaoHeader);
