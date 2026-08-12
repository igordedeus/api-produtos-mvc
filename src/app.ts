import express from "express";
import { ProdutoRepository } from "./repositories/ProdutoRepository";
import { ProdutoService } from "./services/ProdutoService";
import { ProdutoController } from "./controllers/ProdutoController";
import { criarProdutoRoutes } from "./routes/ProdutoRoutes";

const app = express();
const PORT = 3000;

const produtoRepository = new ProdutoRepository();
const produtoService = new ProdutoService(produtoRepository);
const produtoController = new ProdutoController(produtoService);

app.use(express.json());
app.use("/produtos", criarProdutoRoutes(produtoController));

app.get("/", (req, res) => {
    res.json({
        mensagem: "API de Produtos funcionando"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});