const express = require("express");

const app = express();

// permite receber JSON
app.use(express.json());

// rota de teste
app.get("/", (req, res) => {
    res.send("API funcionando");
});

// importar rotas
const livrosRoutes = require("./routes/livrosRoutes");

// usar rotas
app.use(livrosRoutes);

module.exports = app;