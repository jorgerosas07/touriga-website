@AGENTS.md

# 🔒 Site com password até ao lançamento
Enquanto a variável `SITE_PASSWORD` existir no Vercel (Project → Settings → Environment Variables), o site inteiro pede password (`src/middleware.ts`) e o `robots.txt` bloqueia os motores de busca. **Para abrir o site ao público: apagar `SITE_PASSWORD` no Vercel e voltar a fazer deploy.** Lembrar o Jorge quando falar em lançar.

# ⚠️ MUITO IMPORTANTE — quando houver um domínio próprio (ou ao publicar com um)

O endereço do site está assumido como `https://touriga-website.vercel.app` em vários sítios. **Quando o cliente tiver um domínio próprio, lembrar o Jorge (jorgetouriga@gmail.com) logo que ele fale em domínio, em publicar ou em SEO, e fazer isto tudo:**

1. **Vercel:** definir a variável de ambiente `NEXT_PUBLIC_SITE_URL=https://<novo-domínio>` (Project → Settings → Environment Variables) e voltar a fazer deploy. Ela alimenta `metadataBase`, os canónicos, os `hreflang`, o `sitemap.xml`, o `robots.txt` e os dados estruturados (`src/lib/site.ts`).
2. **`public/llms.txt`:** os links estão escritos à mão com `touriga-website.vercel.app`. Trocar todos pelo novo domínio.
3. **Redirecionar** `touriga-website.vercel.app` para o novo domínio (Vercel → Domains), para não haver dois sites iguais para o Google.
4. **Google Search Console:** registar o novo domínio e enviar `https://<novo-domínio>/sitemap.xml`. Se já estava registado o endereço antigo, usar "Alteração de endereço".
5. **Google Business Profile** (ficha do Google Maps): pôr o novo endereço como site.
6. Pedir aos **importadores** e a quem já tem links para o site que atualizem para o novo domínio.
7. Confirmar a **imagem de partilha** (`public/og.jpg`) e os títulos colando o link novo no WhatsApp/LinkedIn.
8. Procurar no código por `vercel.app` e confirmar que já não sobra nenhum (`grep -rn "vercel.app" src public`).

## Também pendente antes do lançamento a sério
- **Páginas legais** (`src/data/legal.ts`: Privacidade, Cookies, Aviso Legal, em EN/PT/FR, rascunho para um advogado rever). Preencher o que está entre `[parênteses retos]`: nome legal confirmado, registo comercial, capital social, autoria das fotografias, prazo de conservação (24 meses é uma proposta). O site usa Vercel Web Analytics (sem cookies, sem banner): ativar em Vercel → Project → Analytics → Enable (o advogado deve validar que dispensa banner). Se se acrescentar Google Analytics ou outro com cookies, pôr banner de consentimento e atualizar estas páginas; se houver venda online, rever tudo.
- **Importadores de exemplo** em `src/lib/importers.ts` (dados falsos, marcados "Exemplo"): já são reais o Canadá (AB2vin, Quebec; FWP, Ontário), o Brasil (Épice), Inglaterra (Southern Wines) e Macau/Hong Kong (Vinomac). Faltam os contactos reais de Portugal, Suécia e Luxemburgo. Confirmar o site do Southern Wines (`https://southernwines.co.uk`, escrito sem a ligação exata) e se o Vinomac atende mesmo Hong Kong.
- **Traduções em PT e FR** (feitas por Claude, nunca revistas por quem domine a língua): texto do CEO, biografia, história da quinta, sexta geração, SEO.
- **Formulário de contacto** só abre o programa de email do visitante (`mailto:`); ligar a um serviço de envio a sério (ex.: Resend) com a chave guardada nas variáveis do Vercel.
- **Página `/compare`** (capturas das versões do site): apagar `public/compare/` e a entrada `compare` do `matcher` em `src/middleware.ts`.
- Fotos pedidas em melhor resolução: cápsula (876 px), foto da família (1066 px), vinho a salpicar (1167 px), garrafa Quinta da Touriga-Chã.

# 🔁 Refazer o SEO quando o site estiver acabado
O pacote de SEO (títulos e descrições em `src/dictionaries/*.json` → `seo`, `src/lib/seo.ts`, `src/lib/schema.ts`, `sitemap.ts`, `robots.ts`, `public/llms.txt`, `public/og.jpg`, textos `alts`) foi feito a meio da construção do site. **O Jorge pediu para o refazer quando o site estiver terminado**, para refletir o conteúdo final: secções e páginas finais, prémios e imprensa confirmados (com fonte), fichas técnicas, importadores reais e nomes definitivos. Lembrar o Jorge disto quando disser que o site está pronto. Avaliação online feita em 22/11/2026 (provisória, sem páginas abertas): Vivino 4,2 (≈8 370 avaliações; Chã 4,4, Puro 4,1), 95 pontos Parker/Squires para o 2013 por confirmar, Jancis Robinson com notas por ver, ouro no Concurso de Vinhos do Douro Superior (2011) e prémio de arquitetura do Douro por confirmar (ano?), nome legal a confirmar (INPI mostra "Casa Rosas - Vinhos, Unipessoal, Lda").

# 🏆 Prémios (página Our Wines, secção `#awards`)
Dados em `src/data/awards.json` (3 línguas), vindos da folha `Premios_QTC.xls` que o Jorge enviou em 22/11/2026 (registo do próprio produtor). Os resultados estão sem ligações às fontes. **Quando houver tempo, pedir ao Jorge os links/artigos/diplomas** (Parker, Decanter, concursos) para os pôr ao lado de cada distinção e confirmar (ex.: a linha de 2005 com "Revista de Vinhos (Feb. 2015)" parece ter data errada). Os cartões de destaque (6) e os totais derivam da folha (4 ouros no Concurso de Vinhos do Douro Superior: 2009, 2011, 2012, 2014; Top 10 em 2005, 2007, 2011, 2013, 2014, 2016; 10 colheitas com 18/20 ou mais). A pesquisa online feita antes falava de "95 Parker para o 2013"; a folha diz 95 para o 2011 e 94+ para o 2013, por isso mandou a folha. Quando refizermos o SEO, os prémios já estão nos dados estruturados (`award`).

