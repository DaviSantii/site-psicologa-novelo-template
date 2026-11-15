# Arquitetura: versão Novelo

## Stack

Vite + TypeScript sem framework, GSAP 3 com ScrollTrigger, Lenis para rolagem suave, Vitest para as funções puras e Playwright para os testes de ponta a ponta. Site estático, sem backend.

## Sequência do topo

- Abordagem: quadros em WebP desenhados num canvas, não vídeo com currentTime, porque a raspagem para trás fica precisa em todos os navegadores e o vídeo é curto.
- Vídeo de origem: 1280x720, 24 fps, 5,9 s, 141 quadros. O vídeo tem 3 px pretos em cima e embaixo; o script corta 4 px (BORDA=4).
- Quadros: todos os 141. Desktop em 1280 px de largura (largura original, sem ampliar), qualidade 78: 1,8 MB. Celular com recorte retrato 9:16 (foco 0,55), 400 px de largura, qualidade 74: 868 KB. A largura do celular é a do recorte original; numa tela retina ela aparece um pouco macia. Um vídeo de origem em 1080p resolveria.
- Carregamento: primeiro e último quadro, depois passos de 16, 8, 4, 2 e 1, com 6 downloads simultâneos. Se um quadro falhar, o canvas desenha o vizinho carregado mais próximo.
- O pôster (primeiro quadro) aparece como img com fetchpriority alta e some quando o primeiro quadro chega no canvas.
- Rolagem em passos no desktop: cada gesto da roda do mouse ou do trackpad dentro do topo leva até a próxima frase inteira (paradas em 0, 0,165, 0,72 e 1 do progresso), numa animação de 1,15 s com a rolagem travada. As paradas foram escolhidas em quadros sem o novelo cortado na borda: 0,165 é o quadro 24 (novelo inteiro com a linha saindo, também no recorte do celular) e 0,72 é o quadro 102 (só as linhas). O callback virtualScroll do Lenis intercepta a roda só dentro do topo; depois da última frase a rolagem volta ao normal. Se a página parar entre duas frases por outro meio (barra de rolagem, teclado), ela completa até a frase mais próxima.
- Celular: o topo ocupa uma tela só e não depende da rolagem. A altura do topo é a área visível medida pela menor entre window.innerHeight, visualViewport e a altura do documento (variável --altura-tela), porque no Chrome do iPhone a barra de baixo cobre parte de 100svh e escondia o botão; ela só é recalculada quando a tela gira. O texto começa abaixo do cabeçalho e o botão fica preso ao fim dessa área visível; se a página sair do lugar, o cabeçalho ganha fundo. Um botão "Próximo" com contador passa as frases animando o progresso da sequência; na última frase ele vira "Conhecer a avaliação" e desce para o conteúdo. A rolagem da página continua livre.
- Movimento reduzido: sem Lenis, sem canvas, topo com altura de uma tela e frases do meio ocultas.

## Arquivos

- src/sequence.ts: canvas, ordem de carregamento, desenho e ScrollTrigger do topo; com manual: true devolve setProgress, usado pelo botão do celular.
- src/passos.ts: paradas do topo e cálculo da próxima parada.
- src/beats.ts: opacidade e deslocamento das frases conforme o progresso.
- src/reveal.ts: entradas das seções, fio das etapas, parallax.
- src/main.ts: Lenis, cabeçalho, botão flutuante, âncoras.
- scripts/extrair-quadros.sh: gera os quadros, pôsteres, último quadro e imagem de compartilhamento.

## Cache

public/_headers define Cache-Control de um ano, imutável, para /frames/* e /img/* (lido pela Cloudflare).

## Testes

- npm test: 12 testes unitários de sequence.ts, beats.ts e passos.ts.
- npm run test:e2e: build de produção + preview na porta 4173, em desktop 1440x900 e iPhone 13 (Chromium). Confere que o canvas pinta, que a rolagem não gera erros, o modo de movimento reduzido, os destinos dos botões de contato, se todas as imagens existem e as paradas do topo (roda do mouse no desktop, botão no celular). As capturas ficam em test-results.

## Desempenho

Ver a seção de auditoria no fim deste arquivo.

## Auditoria de desempenho (15/11/2026)

O Lighthouse não abriu o Chrome nesta máquina (erro "spawn UNKNOWN"), então a medição foi feita com Playwright e PerformanceObserver sobre o build de produção servido localmente, sem CDN. Rodar o Lighthouse ou o PageSpeed Insights de novo depois de publicar.

| Cenário | FCP | LCP | CLS | Canvas com 1º quadro | Transferido até 3 s depois |
|---|---|---|---|---|---|
| iPhone 13, 1,6 Mbps, 150 ms, CPU 4x mais lenta | 812 ms | 1488 ms | 0,000 | 1733 ms | 0,57 MB |
| Desktop 1440x900, 10 Mbps, 40 ms | 312 ms | 484 ms | 0,000 | 501 ms | 1,60 MB |

## Publicação

Cloudflare Workers com arquivos estáticos: `wrangler.jsonc` aponta para `dist/` e `npm run deploy` faz o build e publica. Se for publicar uma demonstração, ela sai com `noindex` e `robots.txt` bloqueando buscadores até o lançamento. 
