import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

export function criarProdutoRoutes(produtoController: ProdutoController){
    const router = Router();

    router.get("/", (req, res) => {
        produtoController.listarTodos(req, res);
    });

    router.get("/nome/:nome", (req, res) => {
        produtoController.buscarPorNome(req, res);
    });

    router.get("/:id", (req, res) => {
        produtoController.buscarPorId(req, res);
    });

    return router;
}