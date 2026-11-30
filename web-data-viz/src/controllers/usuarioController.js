var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
var usuarioModel = require("../models/usuarioModel");

async function cadastrar(req, res) {
    var nome = req.body.nome;
    var email = req.body.email;
    var senha = req.body.senha;

    if (!nome) {
        return res.status(400).send("Seu nome está undefined!");
    }
    if (!email) {
        return res.status(400).send("Seu email está undefined!");
    }
    if (!senha) {
        return res.status(400).send("Sua senha está undefined!");
    }

    try {
        var senhaHash = await bcrypt.hash(senha, 10);
        var resultado = await usuarioModel.cadastrar(nome, email, senhaHash);
        res.json(resultado);
    } catch (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage || erro.message);
    }
}

async function autenticar(req, res) {
    var email = req.body.email;
    var senha = req.body.senha;

    if (!email) {
        return res.status(400).send("Seu email está undefined!");
    }
    if (!senha) {
        return res.status(400).send("Sua senha está undefined!");
    }

    try {
        var resultado = await usuarioModel.autenticar(email);

        if (resultado.length === 0) {
            return res.status(403).send("Email e/ou senha inválido(s)");
        }

        var usuario = resultado[0];
        var senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            return res.status(403).send("Email e/ou senha inválido(s)");
        }

        var token = jwt.sign(
            { idUsuario: usuario.idUsuario, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            idUsuario: usuario.idUsuario,
            nome: usuario.nome,
            email: usuario.email,
            descricao: usuario.descricao,
            imagemUrlPerfil: usuario.imagemUrlPerfil,
            token: token
        });
    } catch (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage || erro.message);
    }
}

async function atualizar(req, res) {
    var idUsuario = req.params.idUsuario;
    var nome = req.body.nome;
    var email = req.body.email;
    var descricao = req.body.descricao;
    var imagemUrlPerfil = req.body.imagemUrlPerfil;
    var senha = req.body.senha;

    if (!idUsuario || !nome || !email) {
        return res.status(400).send("Dados obrigatórios ausentes!");
    }

    try {
        var senhaHash = senha ? await bcrypt.hash(senha, 10) : null;
        var resultado = await usuarioModel.atualizar(
            idUsuario,
            nome,
            email,
            descricao,
            imagemUrlPerfil,
            senhaHash
        );
        res.json(resultado);
    } catch (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage || erro.message);
    }
}

module.exports = {
    cadastrar,
    autenticar,
    atualizar
};