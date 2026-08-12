import { Request, Response } from "express";
import { ProdutoService } from "../services/ProdutoService";

export class ProdutoController {
    private produtoService: ProdutoService;

    constructor(produtoService: ProdutoService) {
        this.produtoService = produtoService;
    }
    listarTodos(req: Request, res: Response): void {
        const produtos = this.produtoService.listarTodos();
        res.json(produtos);
    }
}