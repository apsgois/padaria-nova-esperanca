# Sistema de pedidos – Padaria Nova Esperança

Página de pedidos online: o cliente escolhe os produtos, informa o endereço (ou retirada), vê o total e envia o pedido pelo WhatsApp.

## Publicar (GitHub Pages)
*Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.*

## Mudar produtos, preços, taxa e número
Tudo no bloco `CONFIG` do `index.html`: `whatsapp` (55 + DDD + número, só dígitos), `produtos`, `taxaEntrega`, `pedidoMinimoEntrega`, `entregaGratisAcima`, `horario`, `tempoEntrega`.

## Disponibilidade do dia (`estoque.json`)
Todo dia, antes de abrir os pedidos, ajuste as quantidades no arquivo `estoque.json`:
- número (ex.: `10`) = quantidade disponível hoje; o cliente não consegue pedir mais que isso e vê "Restam N" quando faltam 5 ou menos;
- `0` = esgotado (o card fica cinza e o botão mostra "Esgotado");
- `null` = sem limite.

Para editar pelo celular ou computador: abra o arquivo no GitHub → ícone de lápis → altere os números → *Commit changes*. O site atualiza em cerca de 1 minuto.
A quantidade **não diminui sozinha** a cada pedido: ela é um limite que você define; confirme a disponibilidade final pelo WhatsApp.
