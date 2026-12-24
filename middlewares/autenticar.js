const jwt = require("jsonwebtoken");

function autenticar(req, res, next) {
    const header = req.headers["authorization"];
    if (!header) {
        return res.status(401).json({ erro: "Token não fornecido." });
    }

    const token = header.split(" ")[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = payload;
        next();
    } catch (erro) {
        return res.status(401).json({ erro: "Token inválido ou expirado." });
    }
}

module.exports = autenticar;
