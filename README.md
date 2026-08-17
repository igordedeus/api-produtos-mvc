# API de Produtos MVC

API REST desenvolvida como parte do Desafio Final do Bootcamp de Arquitetura de Software.

O projeto demonstra a implementação de uma API para gerenciamento de produtos utilizando **Node.js, TypeScript, Express e arquitetura em camadas baseada no padrão MVC**.

## Tecnologias utilizadas

* Node.js
* TypeScript
* Express
* Git e GitHub
* VS Code

## Funcionalidades

A API disponibiliza as seguintes operações:

* Criar produto
* Listar todos os produtos
* Buscar produto por ID
* Buscar produtos por nome
* Atualizar produto
* Excluir produto
* Contar o total de produtos

## Arquitetura

A aplicação foi organizada em camadas com responsabilidades separadas:

```text
Cliente HTTP
    ↓
Routes
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
Model
```

### Routes

Responsável pelo mapeamento dos endpoints HTTP e pelo direcionamento das requisições para o Controller correspondente.

### Controller

Recebe as requisições HTTP, extrai parâmetros e dados enviados pelo cliente, chama os serviços da aplicação e monta as respostas HTTP.

### Service

Representa a camada de serviços e regras de negócio. Faz a comunicação entre Controller e Repository.

### Repository

Responsável pelo acesso e manipulação dos dados da aplicação.

Neste projeto, os produtos são armazenados em memória para manter o foco na arquitetura proposta pelo exercício.

### Model

Representa as entidades do domínio. A entidade `Produto` possui:

* `id`
* `nome`
* `preco`
* `quantidade`

## Estrutura de pastas

```text
src/
├── controllers/
│   └── ProdutoController.ts
├── models/
│   └── Produto.ts
├── repositories/
│   └── ProdutoRepository.ts
├── routes/
│   └── ProdutoRoutes.ts
├── services/
│   └── ProdutoService.ts
└── app.ts
```

O arquivo `app.ts` é responsável pela configuração do Express, criação das dependências, associação das rotas e inicialização do servidor.

## Endpoints

| Método | Endpoint               | Descrição                   |
| ------ | ---------------------- | --------------------------- |
| GET    | `/produtos`            | Lista todos os produtos     |
| GET    | `/produtos/contar`     | Retorna o total de produtos |
| GET    | `/produtos/:id`        | Busca produto pelo ID       |
| GET    | `/produtos/nome/:nome` | Busca produtos pelo nome    |
| POST   | `/produtos`            | Cria um novo produto        |
| PUT    | `/produtos/:id`        | Atualiza um produto         |
| DELETE | `/produtos/:id`        | Exclui um produto           |

## Exemplo de produto

```json
{
  "id": 1,
  "nome": "Mouse",
  "preco": 10.99,
  "quantidade": 5
}
```

## Executando o projeto

Clone o repositório e instale as dependências:

```bash
npm install
```

Para executar em modo de desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

Para verificar a compilação TypeScript:

```bash
npm run build
```

## Persistência

A aplicação utiliza armazenamento em memória.

Portanto, produtos criados, atualizados ou excluídos durante a execução são reinicializados quando o servidor é reiniciado.

Uma evolução futura da arquitetura pode substituir o Repository em memória por uma implementação utilizando banco de dados.

## Objetivo arquitetural

A separação das responsabilidades permite que alterações em uma camada tenham menor impacto sobre as demais.

Por exemplo, a implementação atual do Repository em memória pode futuramente ser substituída por uma implementação com banco de dados, mantendo Controller, Service e Model com poucas ou nenhuma alteração.

## Diagrama de Arquitetura

![Arquitetura da API](docs/arquitetura.png)