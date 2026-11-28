var database = require("../database/config")

function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT idUsuario AS id, nome, email FROM usuario WHERE email = '${email}' AND senha = '${senha}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a var instrucaoSql
function cadastrar(nome, email, senha) {
    var instrucaoSql = `
        INSERT INTO usuario (nome, email, senha) VALUES ('${nome}', '${email}', '${senha}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function atualizar(idUsuario, nome, email, descricao, imagemUrlPerfil, senha) {
    var nomeFormatado = nome.replace(/'/g, "''");
    var emailFormatado = email.replace(/'/g, "''");
    var descricaoFormatada = descricao ? descricao.replace(/'/g, "''") : "";
    var imagemFormatada = imagemUrlPerfil ? imagemUrlPerfil.replace(/'/g, "''") : "";

    var instrucaoSql = `
        UPDATE usuario 
        SET nome = '${nomeFormatado}', 
            email = '${emailFormatado}', 
            descricao = '${descricaoFormatada}', 
            imagemUrlPerfil = '${imagemFormatada}'
            ${senha ? `, senha = '${senha.replace(/'/g, "''")}'` : ""}
        WHERE idUsuario = ${idUsuario};
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    atualizar
};