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
    
    contar(req: Request, res: Response): void {
        const total = this.produtoService.contar();

        res.json({ total });
    }

    criar(req: Request, res: Response): void {
        const { nome, preco, quantidade } = req.body;

        if (
            typeof nome !== "string" ||
            nome.trim() === "" ||
            typeof preco !== "number" ||
            typeof quantidade !== "number"
        ) {
            res.status(400).json({
                mensagem: "Dados inválidos"
            });
            return;
        }

        const produto = this.produtoService.criar(
            nome.trim(),
            preco,
            quantidade
        );

        res.status(201).json(produto);
    }

    atualizar(req: Request, res: Response): void {
        const id = Number(req.params.id);
        const { nome, preco, quantidade } = req.body;

        if (
            Number.isNaN(id) ||
            typeof nome !== "string" ||
            nome.trim() === "" ||
            typeof preco !== "number" ||
            typeof quantidade !== "number"
        ) {
            res.status(400).json({
                mensagem: "Dados inválidos"
            });
            return;
        }

        const produto = this.produtoService.atualizar(
            id,
            nome.trim(),
            preco,
            quantidade
        );

        if (!produto) {
            res.status(404).json({
                mensagem: "Produto não encontrado"
            });
            return;
        }

        res.json(produto);
    }
    
    excluir(req: Request, res: Response): void {
        const id = Number(req.params.id);

        if (Number.isNaN(id)) {
            res.status(400).json({
                mensagem: "ID inválido"
            });
            return;
        }

        const excluido = this.produtoService.excluir(id);

        if (!excluido) {
            res.status(404).json({
                mensagem: "Produto não encontrado"
            });
            return;
        }

        res.status(204).send();
    }
}