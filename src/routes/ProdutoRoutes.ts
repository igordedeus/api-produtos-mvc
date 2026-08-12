import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

export function criarProdutoRoutes(produtoController: ProdutoController){
    const router = Router();

    router.get("/", (req, res) => {
        produtoController.listarTodos(req, res);
    });
    return router;
}