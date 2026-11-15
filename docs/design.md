# Design: versão Novelo

## Ideia

O vídeo mostra um novelo de lã azul que se desenrola da esquerda para a direita e deixa três linhas retas no chão. A metáfora do site é a da avaliação neuropsicológica como o trabalho de achar a ponta do fio e seguir, com calma, até o que parecia nó virar linha. As três linhas que sobram no fim do vídeo reaparecem como fios no começo da primeira seção e como o fio que liga as etapas.

## Paleta

Tirada do próprio vídeo (palettegen do ffmpeg). O fundo do vídeo é claro, por isso o site é claro, ao contrário do padrão escuro de sites cinematográficos.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| --bg | #EEEEEA | fundo, igual ao fundo do vídeo | |
| --surface | #E4E5E1 | caixa de opiniões | |
| --fg | #10161C | texto e botões, quase preto | 15,65:1 sobre --bg |
| --muted | #3B444D | texto de apoio | 8,52:1 sobre --bg, 7,83:1 sobre --surface |
| --accent | #4B6079 | rótulos, números, fio das etapas | 5,56:1 sobre --bg |
| --accent-soft | #9FB0C4 | fios decorativos (só decoração) | |
| --line | #C9CCCA | divisórias | |

Rodapé: texto #A9B1BA sobre #1E2833 dá 6,89:1.

## Tipografia

Instrument Serif para títulos e frases do topo (serifa fina, editorial e calma; no topo as frases usam #0A0E12, 16,65:1) e Figtree 400/500/600 para o corpo. Títulos com entrelinha entre 0,98 e 1,05; corpo com 1,6.

## Tom de voz

Acolhedor e preciso, em primeira pessoa quando a profissional fala de si. Sem promessas de cura, sem números inventados, sem depoimentos copiados (o Código de Ética do psicólogo restringe o uso de depoimentos em divulgação, então o site só cita o número de opiniões e as qualidades mais mencionadas no Doctoralia, com link).

## Frases do topo

| Progresso | Momento do vídeo | Frase |
|---|---|---|
| 0 a 0,08 | novelo parado | Todo novelo tem uma ponta por onde começar. (h1) |
| 0,13 a 0,48 | novelo rola e solta os fios | Atenção, memória, linguagem e emoção, olhadas fio por fio. |
| 0,54 a 0,74 | novelo sai de cena | Até que aquilo que parecia nó vire uma linha que dá para seguir. |
| 0,80 a 1 | só as linhas | Nome, CRP, público atendido e botão de agendamento |

As frases ficam no terço de cima, onde o vídeo é vazio. O novelo ocupa a metade de baixo.

## Ordem das seções

1. Topo com a sequência (420vh no desktop com paradas por frase; no celular, uma tela com botão Próximo).
2. Sobre a profissional e formação: foto principal grande (fixa ao lado do texto no desktop), foto menor no consultório sobreposta no canto, texto e formação.
3. O que é a avaliação neuropsicológica, com os três fios se desenhando no alto.
4. Para quem: crianças, adolescentes, adultos e idosos.
5. O que pode ser investigado: lista tipográfica.
6. Etapas: quatro passos ligados por um fio SVG que se desenha com a rolagem.
7. Faixa com parallax (pedras empilhadas).
8. Opiniões no Doctoralia (número e qualidades mais citadas).
9. Consultórios: dois endereços e atendimento online.
10. Chamada final com o último quadro do vídeo.
11. Rodapé com CRP, telefone e redes.

## Movimento

Entradas de 0,8 a 1,4 s com power3.out e deslocamentos de 24 a 48 px. Imagens com recorte que abre (clip-path) e leve zoom ligado à rolagem. Nada gira ou pisca. Com prefers-reduced-motion o topo vira uma tela parada com o pôster, o título e o botão, sem rolagem suave.
