# Aethelred — site institucional

Site estático (HTML + CSS, sem build) publicado pelo GitHub Pages em **aethelred.com.br**, com DNS e e-mail pela Cloudflare.

## Publicação: cuidado
- **Enviar para `main` no GitHub coloca o site no ar em cerca de 1 minuto.** Nunca fazer push sem o OK explícito do dono.
- **O repositório é público.** Nunca commitar contratos, LOIs, documentos de clientes, passaportes, CNH, dados bancários, contatos pessoais ou chaves. Use `[campo]` para o que ainda não foi definido.
- Não inventar dados (ano de fundação, escritórios, números, clientes, depoimentos). Fato que falta vira `[campo]`.

## Estrutura
- `/` → holding Aethelred Partners (`index.html`)
- `/private/` → Aethelred Private: aquisição e venda discreta de ativos de alto valor (aviação, náutica, automóveis, relógios, arte)
- `/export/` → Aethelred Export: estruturação comercial e validação documental para operações internacionais
- `assets/css/base.css` → tokens e componentes comuns (direção A). Toda página nova usa esse arquivo; estilos específicos ficam na própria página.
- `assets/js/site.js` → entrada suave ao rolar e formulário "Iniciar uma conversa" (abre e-mail; WhatsApp quando `WHATSAPP` estiver preenchido).
- `_prototipos/` → estudos locais das três direções; fora do git (`.git/info/exclude`) e fora do site.
- `assets/` → logos em PNG transparente (o vetor oficial ainda não existe). Os arquivos `*_transparent.png` são os mestres; `aethelred_full_320.png` e `aethelred_monogram_72.png` são só reduções deles, usadas nas máscaras do CSS. `assets/img/` → favicon e imagem de compartilhamento (og-image)
- `assets/fonts/` → Newsreader e IBM Plex Mono em WOFF2 (licença SIL OFL), só a parte latina e os pesos usados; o site não chama o Google Fonts.
- Cabeçalho: marca, `nav.menu` (o link com classe `extra` some entre 961 e 1180 px para o menu caber sobre a foto) e o botão fora do `nav`. No celular, os links viram uma segunda linha.
- Fotos com `srcset`/`sizes` e `width`/`height`; a do navio (Export) usa `q=50` por ser pesada.
- `404.html`, `favicon.ico`, `robots.txt` (o que vale no ar é o gerenciado pela Cloudflare), `sitemap.xml` (atualizar `lastmod` ao mudar páginas), `CNAME` (não mexer no CNAME)

## Manual da marca (edição 02, dez 2026)
Fonte: canvas "Aethelred Private — Mockups da Home", página "Manual da marca". Resumo das regras:

- **Logo:** arquivo mestre aprovado; não redesenhar, redesenhar o nome, esticar, girar, recolorir fora da paleta nem aplicar sombra ou brilho. Versão padrão no digital: tinta (uma cor). Mínimo: logo completo 40 px de altura; símbolo 16 px. Área de proteção = ¼ da altura do símbolo.
- **Assinatura tipográfica** (símbolo + "AETHELRED PARTNERS" em mono) só em navegação e cabeçalhos; não substitui o logo.
- **Cores:** Papel `#F5F1E8` (fundo) · Tinta `#1A1614` (texto) · Grafite `#5E564C` (texto secundário) · Carvão `#2C2824` (fundo escuro) · Champanhe `#B8985F` (símbolo, filetes; texto só sobre escuro) · Cinza quente `#9B8E7E` (só linhas) · Selo `#9B2D20` (sigilo, no máximo um por página) · Papel 2 `#ECE6DA` (áreas de destaque). Champanhe e cinza quente nunca como texto sobre fundo claro.
- **Tipografia:** Newsreader (títulos e texto, pesos 300/400/500, itálico para ênfase) e IBM Plex Mono (referências, rótulos, datas, campos). Espaçamento largo só em rótulos mono. Nada de Georgia, Inter ou fontes do sistema como identidade.
- **Linguagem de documento:** referências `AP-[CAT]-[Nº]` (AV, NA, AU, RL, AE, EX), seções com §, "FLS.", carimbo vermelho e tarjas pretas para dados sob NDA.
- **Voz:** português primeiro; frases curtas e concretas; sem "excelência", "soluções", "líder", "exclusivo", "luxo", "oportunidade única", emoji ou exclamação. Frases oficiais: "Antes de executar, validar." · "Atendimento mediante apresentação." · "O que tem valor raramente está anunciado."
- **Evitar cara de IA:** sem degradês, brilhos, glassmorphism, cards com borda colorida à esquerda, ícones genéricos, centralização de template, animação chamativa.

## Direção do site (A · Galeria, escolhida em dez 2026)
- Posicionamento: acesso privado, originação e transações fora do mercado aberto. "Acesso estratégico" é a moldura dos sete universos da Private (aviação executiva, náutica, automóveis de coleção, relojoaria e joalheria, arte e colecionáveis, imóveis excepcionais, acesso estratégico).
- Duas camadas: a pública é editorial (papel, fotografia grande, composição assimétrica, ritmo lento); a linguagem de documento (AP-, Fls., carimbo, tarjas) fica em detalhes e nos materiais enviados depois do primeiro contato.
- Primeiro contato sem barreira: "Iniciar uma conversa", sem protocolo, sem indicação, sem documentos. Não usar "Atendimento mediante apresentação" na camada pública.
- Cor de linha sobre papel: Pedra `#C9C3B7` (só linhas).
- Sem Brasília como identidade, sem dados pessoais do dono e sem CNPJ no site, até decisão em contrário.
- Fotos atuais são provisórias (Unsplash, servidas do próprio Unsplash); a meta é ensaio próprio de lugares e materiais, não de ativos. Imagens ilustram universos e não podem parecer ofertas.

## Qualidade
- Funciona no celular (testar 390 px) e no desktop (1440 px); contraste mínimo 4,5:1; botões e links de verdade (`<a>`, `<button>`), foco visível; respeitar `prefers-reduced-motion`.
- Visualizar localmente antes de qualquer publicação (servidor estático na raiz do repositório).
- Ao mudar `base.css` ou `site.js`, trocar o `?v=` desses links em todas as páginas antes de publicar. A Cloudflare e o navegador guardam CSS e JS por até 4 horas; sem isso, a página nova abre com o visual antigo.
- A Cloudflare reescreve os e-mails do HTML (Email Obfuscation) e injeta um script para decodificá-los; é esperado que o HTML no ar seja diferente do arquivo local por isso.
