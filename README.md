
# Sistema Web de Aluguel de Automóveis

Trabalho Prático 2 - PUC Minas.

Sistema web para gestão de pedidos de aluguel de automóveis. O cliente se cadastra e faz seus pedidos de aluguel, e os agentes (empresas ou bancos) fazem a avaliação financeira desses pedidos.

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Modelagem UML](#modelagem-uml)
- [Instalação e Execução](#instalação-e-execução)
- [Dados de Exemplo](#dados-de-exemplo)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Funcionalidades Implementadas e Pendências](#funcionalidades-implementadas-e-pendências)
- [Autores](#autores)

## Sobre o Projeto

O sistema tem dois perfis de usuário:

- **Cliente:** faz o cadastro, cria, consulta, edita e cancela os próprios pedidos de aluguel.
- **Agente:** representa uma empresa ou um banco. Analisa os pedidos e altera o status deles. Somente agentes do tipo banco podem conceder contratos de crédito.

Para usar o sistema é preciso ter cadastro e fazer login.

## Funcionalidades

- Cadastro e login de clientes e agentes.
- Cadastro, consulta, edição e exclusão de clientes (com até 3 vínculos empregatícios e rendimentos).
- Cadastro, consulta, edição e exclusão de agentes.
- Cadastro, consulta, edição e exclusão de automóveis, com proprietário (cliente, empresa ou banco).
- Criação, consulta, edição e cancelamento de pedidos de aluguel pelo cliente.
- Avaliação financeira dos pedidos pelos agentes (parecer, data, observação e agente responsável).
- Contratos de crédito concedidos por agentes do tipo banco.

Status do pedido:

| Status                 | Significado                                               |
| ---------------------- | --------------------------------------------------------- |
| Em análise            | Pedido criado pelo cliente e aguardando avaliação.      |
| Aprovado               | Pedido aprovado financeiramente pelo agente.              |
| Reprovado              | Pedido recusado na análise financeira.                   |
| Cancelado              | Pedido cancelado pelo cliente.                            |
| Contrato em execução | Pedido aprovado e confirmado para execução do contrato. |

## Tecnologias Utilizadas

- Node.js
- Express
- MongoDB Atlas com Mongoose
- JWT (jsonwebtoken) e cookie-parser para o login
- HTML, CSS e JavaScript no front-end
- PlantUML para os diagramas

## Arquitetura

O projeto segue o padrão MVC:

- **Model** (`src/models`): representa os dados salvos no MongoDB (Cliente, Agente, Automovel, Pedido e Contrato).
- **View** (`public`): páginas HTML, CSS e JavaScript que o usuário acessa.
- **Controller** (`src/controllers`): recebe as requisições, aplica as regras de negócio e usa os models.

As rotas ficam em `src/routes/routes.js` e o controle de login e perfil fica em `src/middlewares/auth.js`.

## Modelagem UML

Os diagramas estão na pasta `docs/diagramas` e as histórias de usuário em `docs/historias-de-usuario.md`.

| Casos de Uso                                     | Classes                                |
| ------------------------------------------------ | -------------------------------------- |
| ![Casos de uso](docs/diagramas/casos-de-uso.png) | ![Classes](docs/diagramas/classes.png) |

| Pacotes                                | Componentes                                    |
| -------------------------------------- | ---------------------------------------------- |
| ![Pacotes](docs/diagramas/pacotes.png) | ![Componentes](docs/diagramas/componentes.png) |

### Evolução dos diagramas entre as sprints

| Sprint   | Entregas                                                                                   | Alterações nos diagramas                                                                                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sprint 1 | Casos de uso, histórias de usuário, diagrama de classes e diagrama de pacotes            | Modelo inicial do sistema, com os perfis cliente e agente.                                                                                                                                        |
| Sprint 2 | Diagramas revisados, diagrama de componentes, CRUD de clientes com MongoDB e estrutura MVC | Diagramas ajustados conforme o feedback recebido e criação do diagrama de componentes.                                                                                                          |
| Sprint 3 | Diagramas finais e protótipo funcional                                                    | Avaliação financeira dentro do pedido, tipo do proprietário do automóvel (cliente, empresa ou banco), status "Contrato em execução" e contrato de crédito ligado a um pedido e a um banco. |

## Instalação e Execução

### Pré-requisitos

- Node.js (versão 20.6 ou superior)
- Uma conta no MongoDB Atlas

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/Lucasfiuza08/aluguel-automoveis.git
cd aluguel-automoveis
```

2. Instale as dependências:

```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto (pode copiar o `.env.example`) e preencha:

```
MONGO_URL=mongodb+srv://usuario:senha@cluster.mongodb.net/
JWT_SECRET=qualquer_texto
PORT=3000
```

4. Popule o banco com os dados de exemplo:

```bash
npm run seed
```

5. Inicie o servidor:

```bash
npm start
```

6. Acesse http://localhost:3000

No Windows, se o PowerShell bloquear o `npm`, use `npm.cmd` no lugar (por exemplo, `npm.cmd start`).

## Dados de Exemplo

Depois de rodar o `npm run seed`, estes usuários ficam disponíveis. A senha de todos é **1234**.

| E-mail            | Perfil           |
| ----------------- | ---------------- |
| maria@email.com   | Cliente          |
| joao@email.com    | Cliente          |
| empresa@email.com | Agente (empresa) |
| banco@email.com   | Agente (banco)   |

## Estrutura de Pastas

```
aluguel-automoveis
├── docs
│   ├── diagramas
│   └── historias-de-usuario.md
├── public
│   ├── css
│   ├── js
│   └── páginas .html
├── src
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── seed.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Funcionalidades Implementadas e Pendências

**Implementado:**

- Cadastro e login com perfis de cliente e agente.
- CRUD de clientes, agentes, automóveis e contratos de crédito.
- Criação, consulta, edição e cancelamento de pedidos.
- Avaliação financeira e atualização do status dos pedidos.
- Script para popular o banco.

**Pendências:**

- Não há painel administrativo (opcional no enunciado).
- O sistema não verifica se o automóvel já está alugado no mesmo período.

## Autores

- Lucas Fiúza - [GitHub](https://github.com/Lucasfiuza08)
