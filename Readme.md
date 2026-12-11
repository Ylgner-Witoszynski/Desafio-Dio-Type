# API TwiDIO

API REST desenvolvida em TypeScript para o projeto TwiDIO. O código separa rotas, controllers, serviços, repositórios e entidades, e usa Express, TypeORM e SQLite.

## Tecnologias

- Node.js e TypeScript
- Express
- TypeORM e SQLite
- Jest e Supertest

## Executar localmente

Pré-requisitos: Node.js e npm.

```bash
git clone https://github.com/Ylgner-Witoszynski/Desafio-Dio-Type.git
cd Desafio-Dio-Type
npm install
npm run typeorm migration:run
```

No Windows, inicie a API com:

```bash
npm run dev:windows
```

Em macOS ou Linux, use:

```bash
npm run dev
```

Os scripts iniciam o servidor na porta `5001`. A rota base é [http://localhost:5001/v1/](http://localhost:5001/v1/).

## Endpoints implementados

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/v1/` | Retorna a mensagem da API. |
| `GET` | `/v1/posts` | Lista os posts armazenados. |
| `GET` | `/v1/posts/:author` | Lista os posts do autor informado no caminho. |
| `DELETE` | `/v1/posts/:id` | Exclui o post identificado pelo ID. |

A implementação atual não possui uma rota `POST` para criar posts.

## Testes

```bash
npm run test:unit
npm run test:integration
```

O projeto também define o comando `npm run lint` para análise estática.

## Autoria

Projeto de estudo atualizado por [Ylgner Witoszynski](https://github.com/Ylgner-Witoszynski).
