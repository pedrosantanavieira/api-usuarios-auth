# API de Usuários com Autenticação JWT

API RESTful para cadastro e login de usuários, com senha criptografada, autenticação via JWT e banco SQLite.

## Tecnologias
- Node.js
- Express
- SQLite (node:sqlite)
- bcryptjs
- jsonwebtoken
- dotenv

## Link da API no ar
https://api-usuarios-auth.onrender.com

## Rotas
- POST /usuarios — cadastra usuário (nome, email, senha)
- POST /usuarios/login — login e geração de token JWT
- GET /usuarios — lista usuários (requer token Bearer)

## Como rodar localmente
npm install
node server.js

## Testes
npm test

## O que foi aprendido
Estrutura MVC, hash de senha com bcrypt, JWT, variáveis de ambiente, testes automatizados e deploy no Render.
