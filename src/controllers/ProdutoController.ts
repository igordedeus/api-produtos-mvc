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

    buscarPorId(req: Request, res: Response): void {
        const id = Number(req.params.id);

        const produto = this.produtoService.buscarPorId(id);
        if (!produto) {
            res.status(404).json({ mensagem: "Produto não encontrado" });
            return;
        }

        res.json(produto);
    }

    buscarPorNome(req: Request, res: Response): void {
        const nome = String(req.params.nome);

        const produtos = this.produtoService.buscarPorNome(nome);

        if (produtos.length === 0) {
            res.status(404).json({ mensagem: "Produto não encontrado" });
            return;
        }

        res.json(produtos);
    }
}