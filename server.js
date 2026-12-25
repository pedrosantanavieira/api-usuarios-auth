require("dotenv").config();
const express = require("express");
const app = express();
const usuarioRoutes = require("./routes/usuarioRoutes");

app.use(express.json());
app.use("/usuarios", usuarioRoutes);
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Servidor rodando na porta 3000 - FEATURE");
    });
}

module.exports = app;
