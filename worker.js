// Servidor de pedidos (Cloudflare Worker).
// Guarda o número do WhatsApp como SEGREDO e devolve o link do WhatsApp com o pedido.
// Variáveis (Settings → Variables and Secrets no Cloudflare):
//   WHATSAPP_NUMBER  (secret)  ex.: 5535999999999  (55 + DDD + número, só dígitos)
//   ALLOWED_ORIGIN   (texto)   ex.: https://apsgois.github.io   (pode listar vários, separados por vírgula)

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
    const cors = {
      "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : (allowed[0] || ""),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const reply = (obj, status = 200) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply({ erro: "método não permitido" }, 405);
    if (allowed.length && !allowed.includes(origin)) return reply({ erro: "origem não permitida" }, 403);

    let body;
    try { body = await request.json(); } catch { return reply({ erro: "pedido inválido" }, 400); }

    const mensagem = String(body.mensagem || "").trim();
    if (!mensagem || mensagem.length > 3500) return reply({ erro: "mensagem inválida" }, 400);

    const numero = String(env.WHATSAPP_NUMBER || "").replace(/\D/g, "");
    if (numero.length < 12) return reply({ erro: "servidor não configurado" }, 500);

    return reply({ url: `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}` });
  },
};
