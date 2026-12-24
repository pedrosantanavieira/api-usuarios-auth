function validarUsuario(req, res, next) {
    const { nome, email, senha } = req.body;

    if (!nome || nome.length < 3) {
        return res.status(400).json({ erro: "Nome inválido (mínimo 3 letras)." });
    }

    if (!email || !email.includes("@") || !email.includes(".")) {
        return res.status(400).json({ erro: "Email inválido." });
    }

    if (!senha || senha.length < 6) {
        return res.status(400).json({ erro: "Senha deve ter no mínimo 6 caracteres." });
    }

    next();
}

module.exports = validarUsuario;
