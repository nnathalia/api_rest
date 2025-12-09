# API REST com Node.js e Express

Esta é uma API REST simples desenvolvida com **Node.js** e **Express**, criada para fins de estudo e testes.  
Ela possui uma rota `/hello` que retorna uma mensagem em formato JSON.

---

## 🚀 Tecnologias usadas

- Node.js
- Express

---

## 📁 Estrutura do projeto

```bash
api_rest/
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── .gitignore
```

## 🔧 Instalação

### 1. Clone este repositório:

```bash
git clone https://github.com/nnathalia/api_rest.git
```

### 2. Instale as dependências:

```bash
npm install
```

## ▶️ Como executar

### Execute o servidor com:

```bash
node server.js
```

### A API rodará em:

```bash
http://localhost:3000
```

## 📌 Rotas

### GET /hello

Retorna uma mensagem confirmando que a API está ativa.

Exemplo de resposta:

```bash
{
  "message": "API REST com Node.js funcionando!"
}
```
