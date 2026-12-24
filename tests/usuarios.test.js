const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const app = require("../server");

test("GET /usuarios sem token deve retornar 401", async () => {
    const resposta = await request(app).get("/usuarios");
    assert.equal(resposta.status, 401);
});

test("POST /usuarios com dados inválidos deve retornar 400", async () => {
    const resposta = await request(app)
        .post("/usuarios")
        .send({ nome: "Jo", email: "invalido", senha: "123" });
    assert.equal(resposta.status, 400);
});

test("POST /usuarios com dados válidos deve retornar 201", async () => {
    const email = `teste${Date.now()}@email.com`;
    const resposta = await request(app)
        .post("/usuarios")
        .send({ nome: "Teste Automatizado", email, senha: "123456" });
    assert.equal(resposta.status, 201);
    assert.equal(resposta.body.nome, "Teste Automatizado");
    assert.equal(resposta.body.email, email);
});

test("POST /usuarios/login com senha correta deve retornar token", async () => {
    const email = `login${Date.now()}@email.com`;
    await request(app).post("/usuarios").send({ nome: "Login Teste", email, senha: "123456" });

    const resposta = await request(app)
        .post("/usuarios/login")
        .send({ email, senha: "123456" });

    assert.equal(resposta.status, 200);
    assert.ok(resposta.body.token);
});

test("POST /usuarios/login com senha errada deve retornar 401", async () => {
    const email = `errado${Date.now()}@email.com`;
    await request(app).post("/usuarios").send({ nome: "Senha Errada", email, senha: "123456" });

    const resposta = await request(app)
        .post("/usuarios/login")
        .send({ email, senha: "senhaerrada" });

    assert.equal(resposta.status, 401);
});
