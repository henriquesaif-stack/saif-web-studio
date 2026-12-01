# Saif Web Studio

Site institucional em português do Brasil, desenvolvido com Next.js App Router, TypeScript e Tailwind CSS. As imagens de portfólio são capturas da Doce Marias em duas resoluções. O formulário monta a mensagem no navegador e a encaminha ao WhatsApp para o visitante revisar e enviar.

## Rodar no computador

Instale Node.js 22 ou 24 e execute, na raiz do projeto:

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Next.js. Para conferir a compilação de produção, execute `npm run build` e `npm start`.

## Publicar na Vercel

1. Adicione o conteúdo desta pasta a um repositório e importe-o como um novo projeto na Vercel. Use o preset Next.js e selecione como raiz a pasta que contém `package.json`.
2. Mantenha as variáveis de sistema da Vercel disponíveis para a compilação ou configure `SITE_URL` no ambiente **Production** com a URL HTTPS oficial. Se definir `SITE_URL`, use apenas a origem, sem caminho, parâmetros ou fragmento. O projeto usa automaticamente `VERCEL_PROJECT_PRODUCTION_URL` quando `SITE_URL` está vazia.
3. Após publicar, confira `/`, `/sitemap.xml`, `/robots.txt`, `/favicon.ico` e `/og-saif.jpg` na URL de produção. Se trocar o endereço oficial, faça uma nova implantação para atualizar as URLs canônicas e os metadados gerados na compilação.

As prévias da Vercel recebem `noindex` e bloqueio de rastreamento. Sem uma origem HTTPS de produção, o site também fica fora da indexação, e o sitemap é gerado sem URLs. Para testes locais desse comportamento, use `.env.example` como referência.

## Alterar conteúdo

- `app/page.tsx` contém serviços, portfólio, processo e perguntas frequentes.
- `lib/studio.ts` reúne os contatos, os textos dos metadados e as mensagens do WhatsApp.
- `app/globals.css` contém o sistema visual e os ajustes responsivos.
- `public/` contém a arte de abertura, a imagem Open Graph e as capturas otimizadas do portfólio.

## Arte da abertura

A ilustração `public/studio-ribbon.webp` foi gerada com ImageGen e otimizada em WebP. A mesma arte integra o cartão `public/og-saif.jpg`.

```text
Use case: stylized-concept. Asset type: square hero art for a premium digital design studio, displayed inside a midnight blue website panel. A single sculptural loop of folded brushed titanium and dark cobalt glass, forming a fluid diagonal S-like ribbon, with a broad twisting band, intricate fine parallel machined grooves on one face, and sharply defined reflective edges. Industrial studio product photography mixed with high-end CGI. Shaped in a controlled three-quarter angle, object large in the center, all edges visible with a little negative space. Electric cobalt and white-blue rim light on the left and top, deep blue reflections, blue glow behind the sculpture, pitch-black and midnight navy vignette at all corners. Stately, clean, substantial, tactile. The result should feel like a custom art-directed album cover for a design studio. Only one sculpture, no text, no lettering, no logos, no people, no planet, no star field, no particles, no neon scribbles or network motifs, no extra objects.
```
