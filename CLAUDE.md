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
- `assets/css/base.css` → tokens e estilos comuns do manual da marca. Toda página nova usa esse arquivo; estilos específicos ficam na própria página.
- `assets/` → logos em PNG transparente (o vetor oficial ainda não existe); `assets/img/` → favicon e imagem de compartilhamento (og-image)
- `404.html`, `robots.txt`, `sitemap.xml`, `CNAME` (não mexer no CNAME)

## Manual da marca (edição 02, dez 2026)
Fonte: canvas "Aethelred Private — Mockups da Home", página "Manual da marca". Resumo das regras:

- **Logo:** arquivo mestre aprovado; não redesenhar, redesenhar o nome, esticar, girar, recolorir fora da paleta nem aplicar sombra ou brilho. Versão padrão no digital: tinta (uma cor). Mínimo: logo completo 40 px de altura; símbolo 16 px. Área de proteção = ¼ da altura do símbolo.
- **Assinatura tipográfica** (símbolo + "AETHELRED PARTNERS" em mono) só em navegação e cabeçalhos; não substitui o logo.
- **Cores:** Papel `#F5F1E8` (fundo) · Tinta `#1A1614` (texto) · Grafite `#5E564C` (texto secundário) · Carvão `#2C2824` (fundo escuro) · Champanhe `#B8985F` (símbolo, filetes; texto só sobre escuro) · Cinza quente `#9B8E7E` (só linhas) · Selo `#9B2D20` (sigilo, no máximo um por página) · Papel 2 `#ECE6DA` (áreas de destaque). Champanhe e cinza quente nunca como texto sobre fundo claro.
- **Tipografia:** Newsreader (títulos e texto, pesos 300/400/500, itálico para ênfase) e IBM Plex Mono (referências, rótulos, datas, campos). Espaçamento largo só em rótulos mono. Nada de Georgia, Inter ou fontes do sistema como identidade.
- **Linguagem de documento:** referências `AP-[CAT]-[Nº]` (AV, NA, AU, RL, AE, EX), seções com §, "FLS.", carimbo vermelho e tarjas pretas para dados sob NDA.
- **Voz:** português primeiro; frases curtas e concretas; sem "excelência", "soluções", "líder", "exclusivo", "luxo", "oportunidade única", emoji ou exclamação. Frases oficiais: "Antes de executar, validar." · "Atendimento mediante apresentação." · "O que tem valor raramente está anunciado."
- **Evitar cara de IA:** sem degradês, brilhos, glassmorphism, cards com borda colorida à esquerda, ícones genéricos, centralização de template, animação chamativa.

## Qualidade
- Funciona no celular (testar 390 px) e no desktop (1440 px); contraste mínimo 4,5:1; botões e links de verdade (`<a>`, `<button>`), foco visível; respeitar `prefers-reduced-motion`.
- Visualizar localmente antes de qualquer publicação (servidor estático na raiz do repositório).
