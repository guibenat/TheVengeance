let database = require("../database/config")

function autenticar(email) {
    let emailFormatado = email.replace(/'/g, "''");
    let instrucaoSql = `
        SELECT idUsuario AS idUsuario id, nome, email,descricao,imagemUrl, senha
        FROM usuario
         WHERE email = '${emailFormatado}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a let instrucaoSql
function cadastrar(nome, email, senhaHash) {
    let nomeFormatado = nome.replace(/'/g, "''")
    var emailFormatado = email.replace(/'/g, "''");

    let instrucaoSql = `
        INSERT INTO usuario (nome, email, senha) 
        VALUES ('${nome}', '${email}', '${senhaHash}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function atualizar(idUsuario, nome, email, descricao, imagemUrlPerfil, senhaHash) {
    let nomeFormatado = nome.replace(/'/g, "''");
    let emailFormatado = email.replace(/'/g, "''");
    let descricaoFormatada = descricao ? descricao.replace(/'/g, "''") : "";
    let imagemFormatada = imagemUrlPerfil ? imagemUrlPerfil.replace(/'/g, "''") : "";

    let instrucaoSql = `
        UPDATE usuario 
        SET nome = '${nomeFormatado}', 
            email = '${emailFormatado}', 
            descricao = '${descricaoFormatada}', 
            imagemUrlPerfil = '${imagemFormatada}'
            ${senhaHash ? `, senha = '${senhaHash.replace(/'/g, "''")}'` : ""}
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