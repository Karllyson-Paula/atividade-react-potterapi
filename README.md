# Catálogo de Livros — Harry Potter

Aplicação React que consulta a PotterAPI e apresenta os livros de Harry Potter. Ao selecionar um livro, a página mostra sua descrição, ano, número de páginas e capa.

## Tecnologias

- React
- JavaScript e JSX
- CSS
- Fetch API
- Vite

## Pré-requisitos

- Node.js
- npm
- Conexão com a internet para consultar a PotterAPI

## Como executar

Na pasta do projeto:

```bash
npm install
npm run dev
```

Abra no navegador o endereço local informado pelo Vite. Para gerar a versão de produção, execute `npm run build`.

## Organização

- `src/App.jsx`: consulta à API e estados compartilhados.
- `src/components/BookList/`: lista de livros.
- `src/components/BookItem/`: item clicável com título e ano.
- `src/components/BookDetails/`: detalhes e capa do livro selecionado.
- `src/utils/getReleaseYear.js`: obtém o ano da data recebida.

## Estudante

Karllyson Paula
