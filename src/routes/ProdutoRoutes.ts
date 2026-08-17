import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

export function criarProdutoRoutes(produtoController: ProdutoController) {
    const router = Router();

    // Find All
    router.get("/", (req, res) => {
        produtoController.listarTodos(req, res);
    });

    // Count
    router.get("/contar", (req, res) => {
        produtoController.contar(req, res);
    });

    // Find By Name
    router.get("/nome/:nome", (req, res) => {
        produtoController.buscarPorNome(req, res);
    });

    // Find By ID
    router.get("/:id", (req, res) => {
        produtoController.buscarPorId(req, res);
    });

    // Create
    router.post("/", (req, res) => {
        produtoController.criar(req, res);
    });

    // Update
    router.put("/:id", (req, res) => {
        produtoController.atualizar(req, res);
    });

    // Delete
    router.delete("/:id", (req, res) => {
        produtoController.excluir(req, res);
    });

    return router;
}