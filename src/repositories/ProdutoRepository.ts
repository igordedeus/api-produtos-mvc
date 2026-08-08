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
}