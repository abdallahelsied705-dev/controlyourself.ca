// robots.txt escrito à mão para incluir Content-Signal (contentsignals.org),
// que o MetadataRoute.Robots do Next.js não suporta. Texto igual ao robots.ts
// anterior + uma linha Content-Signal por grupo. Política do dono:
// pesquisa, respostas de IA e treino permitidos.
const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Googlebot
User-Agent: Google-Extended
User-Agent: Bingbot
User-Agent: OAI-SearchBot
User-Agent: ChatGPT-User
User-Agent: GPTBot
User-Agent: PerplexityBot
User-Agent: Perplexity-User
User-Agent: ClaudeBot
User-Agent: Claude-User
User-Agent: Claude-SearchBot
User-Agent: Applebot-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: https://www.controlyourself.ca/sitemap.xml
`;

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600",
};

export function GET() {
  return new Response(body, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
