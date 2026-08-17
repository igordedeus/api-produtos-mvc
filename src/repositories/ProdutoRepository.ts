import { Produto } from "../models/Produto";

export class ProdutoRepository {
    private produtos: Produto[] = [];
        constructor() {
            this.produtos = [
                new Produto(1, "Mouse", 10.99, 5),
                new Produto(2, "Teclado", 20.99, 3)
            ];
        }
    listarTodos(): Produto[] {
        return this.produtos;
    }

    buscarPorId(id: number): Produto | undefined {
        return this.produtos.find(produto => produto.id === id);
    }

    buscarPorNome(nome: string): Produto[] {
        return this.produtos.filter(
            produto => produto.nome.toLowerCase() === nome.toLowerCase()
            );
    }
    
    private proximoId = 3;

    contar(): number {
        return this.produtos.length;
    }

    criar(nome: string, preco: number, quantidade: number): Produto {
        const produto = new Produto(
            this.proximoId++,
            nome,
            preco,
            quantidade
        );

        this.produtos.push(produto);

        return produto;
    }

    atualizar(
        id: number,
        nome: string,
        preco: number,
        quantidade: number
    ): Produto | undefined {

        const produto = this.buscarPorId(id);

        if (!produto) {
            return undefined;
        }

        produto.nome = nome;
        produto.preco = preco;
        produto.quantidade = quantidade;

        return produto;
    }

    excluir(id: number): boolean {
        const indice = this.produtos.findIndex(
            produto => produto.id === id
        );

        if (indice === -1) {
            return false;
        }

        this.produtos.splice(indice, 1);

        return true;
    }
}