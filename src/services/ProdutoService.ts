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

    buscarPorId(id: number): Produto | undefined {
        return this.produtoRepository.buscarPorId(id);
    }

    buscarPorNome(nome: string): Produto[] {
        return this.produtoRepository.buscarPorNome(nome);
    }

}