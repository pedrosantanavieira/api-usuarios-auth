const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const usuarioModel = require("../models/usuarioModel");

function listarUsuarios(req, res) {
    const usuarios = usuarioModel.listar();
    res.json(usuarios);
}

async function criarUsuario(req, res) {
    const { nome, email, senha } = req.body;

    try {
        const hash = await bcrypt.hash(senha, 10);
        const novo = usuarioModel.criar(nome, email, hash);
        res.status(201).json(novo);
    } catch (erro) {
        if (erro.message && erro.message.includes("UNIQUE")) {
            return res.status(400).json({ erro: "Email já cadastrado." });
        }
        res.status(500).json({ erro: "Erro ao cadastrar usuário." });
    }
}

async function login(req, res) {
    const { email, senha } = req.body;

    const usuario = usuarioModel.buscarPorEmail(email);
    if (!usuario) {
        return res.status(401).json({ erro: "Credenciais inválidas." });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaCorreta) {
        return res.status(401).json({ erro: "Credenciais inválidas." });
    }

    const token = jwt.sign({ id: usuario.id, email: usuario.email }, process.env.JWT_SECRET, {
        expiresIn: "1h"
    });

    res.json({ mensagem: "Login realizado com sucesso.", token });
}

module.exports = { listarUsuarios, criarUsuario, login };
