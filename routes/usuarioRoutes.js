const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");
const validarUsuario = require("../middlewares/validarUsuario");
const autenticar = require("../middlewares/autenticar");

router.get("/", autenticar, usuarioController.listarUsuarios);
router.post("/", validarUsuario, usuarioController.criarUsuario);
router.post("/login", usuarioController.login);

module.exports = router;
