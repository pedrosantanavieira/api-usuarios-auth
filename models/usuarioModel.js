const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./usuarios.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        senha_hash TEXT NOT NULL
    )
`);

function listar() {
    const stmt = db.prepare("SELECT id, nome, email FROM usuarios");
    return stmt.all();
}

function buscarPorEmail(email) {
    const stmt = db.prepare("SELECT * FROM usuarios WHERE email = ?");
    return stmt.get(email);
}

function criar(nome, email, senhaHash) {
    const stmt = db.prepare("INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)");
    const info = stmt.run(nome, email, senhaHash);
    return { id: info.lastInsertRowid, nome, email };
}

module.exports = { listar, buscarPorEmail, criar };
