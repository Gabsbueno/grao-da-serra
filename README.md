# Grão da Serra

Checkout front-end de um café especial em grãos, feito para um desafio técnico de Front-end Júnior. A marca é fictícia.

O objetivo é mostrar o fluxo completo no navegador: escolher a quantidade, informar os dados, iniciar o pagamento e ver o resultado. Uma serra ilustrada reage ao pedido: o sol sobe com a quantidade, amanhece na aprovação e o tempo fecha na recusa, falha ou cancelamento.

## Tecnologias

React, TypeScript, Vite, CSS puro e SVG. Testes com Vitest, Testing Library e jsdom.

## Arquitetura

    src/
      components/   ProductSummary, CheckoutForm, PaymentStatus, Serra
      data/         produto, faixas de desconto e cálculo do total
      lib/          formatação e validação (funções puras)
      services/     gateway.ts: único ponto que fala com a gateway
      App.tsx       estado do checkout

## Como executar

Requer Node.js LTS.

    npm install
    npm run dev

Abra http://localhost:5173. Sem configuração, o projeto roda em modo **mock**.

## Variáveis de ambiente

Veja `.env.example`. Para usar o ambiente de testes da gateway, crie `.env.local`:

    VITE_GATEWAY_MODE=sandbox
    VITE_GATEWAY_TOKEN=seu_token_de_staging

Reinicie o `npm run dev` depois de alterar o arquivo.

## Integração de pagamento

Gateway escolhida: **Juntos Se Faz** (staging), via API REST.

1. `POST /payments` cria o pagamento (valor, moeda e método: Pix ou cartão).
2. A pessoa escolhe o resultado do teste.
3. `POST /payments/{id}/approve`, `/decline` ou `/cancel` atualiza o status.

Estados na interface: carregando, iniciado, aprovado, recusado, cancelado e falha.

### Limitação: CORS

A API não envia o cabeçalho `Access-Control-Allow-Origin`, então o navegador bloqueia chamadas diretas. Sem criar back-end:

- **Desenvolvimento:** o proxy do Vite (`vite.config.ts`) repassa as chamadas de `/jsf` à gateway. A integração real foi verificada assim (criação com status 201 e aprovação com 200).
- **Versão publicada:** usa o mock, identificado na tela. O proxy não existe no build.

## Segurança

- `.env.local` está no `.gitignore`; o token não vai para o repositório.
- Variáveis `VITE_` entram no código do navegador. Por isso, não publique um build com o token.
- Nome, e-mail e CPF não são enviados à gateway.
- Nenhum dado de cartão é coletado.

## Testes

    npm test

7 testes: formatação e validação de CPF, campos obrigatórios, foco no primeiro erro e os fluxos de aprovação, recusa e cancelamento. Usam sempre o mock.

## Uso de inteligência artificial

**Ferramenta:** Claude (Anthropic).

**Etapas:** análise da documentação das gateways, estrutura do projeto, interface, ilustração em SVG, validações, integração, proxy, testes e este README. A maior parte do código foi gerada com a IA, a partir das minhas escolhas de produto e dos meus retornos sobre o visual.

**Verificação:** executei o projeto localmente, conferi as chamadas à gateway na aba Network e rodei os testes automatizados.

## Itens do enunciado que não se aplicam

O projeto não tem back-end, por isso não há banco de dados, Swagger UI nem API hospedada.

## Aplicação publicada

https://grao-da-serra-nine.vercel.app/

A versão publicada roda em modo simulação (mock).
