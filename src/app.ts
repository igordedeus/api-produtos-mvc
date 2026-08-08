import express from "express";
import { ProdutoRepository } from "./repositories/ProdutoRepository";

const app = express();
const PORT = 3000;

const produtoRepository = new ProdutoRepository();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensagem: "API de Produtos funcionando"
    });
});

app.get("/produtos", (req, res) => {
    const produtos = produtoRepository.listarTodos();
    res.json(produtos);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});