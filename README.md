# Sistema de pedidos – Padaria Nova Esperança

Página de pedidos online: o cliente escolhe os produtos, informa o endereço (ou retirada), vê o total e envia o pedido pelo WhatsApp.

## Arquivos
- `index.html` – a página (hospedada no GitHub Pages).
- `worker.js` – pequeno servidor (Cloudflare Worker, grátis) que guarda o número do WhatsApp em segredo.

## Por que existe o `worker.js`?
O GitHub Pages só publica arquivos estáticos e este repositório é público: qualquer número escrito em `index.html` (ou em um `.env` publicado junto) apareceria para todo mundo. Por isso o número fica como **segredo no Cloudflare**, e a página só pede o link do WhatsApp para o servidor na hora de enviar o pedido.

## Passo a passo

### 1. Publicar a página (GitHub Pages)
*Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.*

### 2. Criar o servidor de pedidos (Cloudflare, plano grátis)
1. Crie uma conta em https://dash.cloudflare.com e abra **Workers & Pages → Create → Create Worker**.
2. Dê o nome `pedidos-padaria` e clique em **Deploy**; depois em **Edit code**, apague tudo, cole o conteúdo de `worker.js` e clique em **Deploy**.
3. Em **Settings → Variables and Secrets**, adicione:
   - `WHATSAPP_NUMBER` (tipo **Secret**): `55` + DDD + número, só dígitos. Ex.: `5535999999999`
   - `ALLOWED_ORIGIN` (tipo Text): `https://apsgois.github.io`
4. Copie o endereço do Worker (algo como `https://pedidos-padaria.SEU-USUARIO.workers.dev`).

### 3. Ligar a página ao servidor
No `index.html`, no bloco `CONFIG`, preencha `apiPedido` com o endereço copiado e faça o commit.

## Mudar produtos, preços e taxa
Tudo no bloco `CONFIG` do `index.html` (produtos, preços, `taxaEntrega`, `pedidoMinimoEntrega`, `entregaGratisAcima`, `horario`, `tempoEntrega`). Para trocar o número do WhatsApp, edite o segredo no Cloudflare; a página não muda.

## Limites
O cliente sempre verá o número ao abrir a conversa no WhatsApp (é para onde ele manda a mensagem). O que o servidor evita é o número ficar escrito no código público do repositório e na página, onde robôs de spam o coletariam.
