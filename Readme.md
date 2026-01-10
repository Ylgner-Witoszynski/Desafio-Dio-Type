# TwiDIO API

#### API desenvolvida para o projeto TwiDIO

### Arquitetura

#### 📂Controllers

> Aplica validações necessárias na requisição.

#### 📂Services

> Aplica regras de negócios antes de enviar ao repositório.

#### 📂Repositories

> Salva os dados no banco de dados.

#### 📂Entities

> Gerencia a estrutura das entidades da aplicação.

#### 📂Database

> Cria as conexões necessárias com o banco de dados.

#### 📂**mocks **

> Armazena os dados e mocks utilizados nos testes unitários.

#### 📂tests

> Armazena as switch de testes de integração.

```
 📁 TwiDIO
   |
   |-  📁 src
   |    |
   |    |- 📁 __mocks_
   |         |- 📄 getEntityManagerMock.ts
   |         |- 📄 mockContentList.ts
   |         |- 📄 mockRequest.ts
   |         |- 📄 mockResponse.ts
   |
   |    |- 📁 database
   |         |- 📁 migrations
   |         |- 📄 index.ts
   |         |- 📄 database.sqlite
   |         |- 📄 database.test.sqlite
   |
   |    |- 📁 controllers
   |         |- 📄 GetAllPostController.ts
   |         |- 📄 MessageController.ts
   |
   |    |- 📁 entities
   |         |- 📄 Post.ts
   |
   |    |- 📁 repositories
   |         |- 📄 PostRepository.ts
   |
   |    |- 📁 services
   |         |- 📄 GetAllPostService.ts
   |
   |    |- 📁 tests
   |         |- 📄 posts.test.ts
   |
   |
   |- 📄 .gitignore
   |- 📄 package.json
   |- 📄 app.ts
   |- 📄 index.ts
   |- 📄 router.ts

```

### Este projeto usa

- Node
- Typescript
- Jest
- SQLite
- TypeORM

### Melhorias Recentes

- **Compatibilidade com Windows:** O script `dev` foi atualizado para garantir que as variáveis de ambiente sejam definidas corretamente em sistemas Windows, permitindo que o projeto seja executado sem problemas usando `npm run dev:windows`.

### Como rodar o projeto

1 - Clone o repositório

2 - Instale todas as dependências

---

    npm install

---

3 - Execute as migrações do banco de dados

---

    npm run typeorm migration:run

---

4 - Inicie a aplicação (para Windows)

---

    npm run dev:windows

---

5 - Acesse a rota principal

<http://localhost:5001/v1/>

### Testando o projeto

#### Testes unitários

---

    yarn test:unit

---

#### Testes de integração

1 - Rode a aplicação em modo de desenvolvimento

---

    yarn run dev

---

1 - Rode os testes de integração no repositório /tests

---

    yarn test:integration

---

### endpoints

**_GET_** /posts

Retorna todos os posts criados no banco de dados

##### Exemplo

---

    http://localhost:5001/v1/posts

---

**_GET_** /posts/:author

Retorna todos os posts criados por um usuário específico.

##### Exemplo

---

    http://localhost:5001/v1/posts/some@email.dio

---

**_POST_** /posts

Cria um novo post no banco de dados. Todos os campos são obrigatórios

##### Exemplo

---

    body {
        author: 'author@email.com',
        content: 'Tuite de exemplo'
    }

---

**_DELETE_** /posts/:id

Exclui um post específico do banco de dados.

##### Exemplo

---

    http://localhost:5001/v1/posts/b0f3d72a-b8a9-45ec-a8f0-a14f65f3597d

---

**Desafios sugeridos**

- Usando os conceitos de TDD

[x] Implementar uma rota que retorne todos os posts de um usuário

[x] Implementar uma rota que permita excluir um post

### Autor

Este projeto foi atualizado por [Seu GitHub](https://github.com/Ylgner-Witoszynski)

### Happy hacking!
# Desafio-Dio-Type
