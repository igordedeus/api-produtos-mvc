import { Produto } from "../models/Produto";
import { ProdutoRepository } from "../repositories/ProdutoRepository";

export class ProdutoService {
    private produtoRepository: ProdutoRepository;

    constructor(produtoRepository: ProdutoRepository) {
        this.produtoRepository = produtoRepository;
    }

    listarTodos(): Produto[] {
        return this.produtoRepository.listarTodos();
    }

}