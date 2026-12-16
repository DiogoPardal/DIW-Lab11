# DIW - DEISI Shop

Projeto de Desenvolvimento de Interfaces Web, laboratórios 9 a 11. Aplicação em Next.js, React, TypeScript e Tailwind CSS.

## Executar localmente

```bash
npm ci
npm run dev
```

Abrir [a loja](http://localhost:3000/produtos) ou [a página inicial](http://localhost:3000).
Para verificar o código e a versão de produção, executar `npm run lint`, `npm run build` e `npm start`.

## Funcionalidades

- Lab 9 - Navegação, componentes JSX, características e cartões das tecnologias.
- Lab 10 - Contador com histórico, tarefas, relógio, likes por tecnologia e consulta de categorias.
- Lab 11 - Catálogo com pesquisa e ordenação, detalhe de produto, carrinho e compra.

A loja consulta a [API da DEISI](https://deisishop.pw.deisi.ulusofona.pt/docs) e precisa de ligação à Internet. Não requer chaves nem variáveis de ambiente.
O carrinho fica no `localStorage`. A API recebe os identificadores dos produtos e calcula o total final com os descontos aplicáveis.
