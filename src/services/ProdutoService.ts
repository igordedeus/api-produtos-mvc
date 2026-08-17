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

    contar(): number {
        return this.produtoRepository.contar();
    }

    criar(nome: string, preco: number, quantidade: number): Produto {
        return this.produtoRepository.criar(nome, preco, quantidade);
    }

    atualizar(
        id: number,
        nome: string,
        preco: number,
        quantidade: number
    ): Produto | undefined {
        return this.produtoRepository.atualizar(
            id,
            nome,
            preco,
            quantidade
        );
    }

    excluir(id: number): boolean {
        return this.produtoRepository.excluir(id);
    }

}