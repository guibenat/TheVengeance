var express = require("express");
var jwt = require("jsonwebtoken");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

function verificarToken(req, res, next) {
    var authHeader = req.headers.authorization;
    var token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).send("Token não fornecido.");
    }

    jwt.verify(token, process.env.JWT_SECRET, function (erro, usuarioDecodificado) {
        if (erro) {
            return res.status(403).send("Token inválido ou expirado.");
        }
        req.usuario = usuarioDecodificado;
        next();
    });
}

router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
});

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

router.put("/atualizar/:idUsuario", verificarToken, function (req, res) {
    usuarioController.atualizar(req, res);
});

module.exports = router;