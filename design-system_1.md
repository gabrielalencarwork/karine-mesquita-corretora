# Design System — Karine Mesquita | Corretora de Imóveis

Extraído do site publicado (`index.html` + `style.css`). Serve de referência para manter consistência em novas páginas, posts, criativos ou materiais impressos da marca.

---

## 1. Posicionamento visual

Identidade **leve, humana e descontraída**, sem perder credibilidade profissional. Diferencia-se dos outros clientes do nicho imobiliário do portfólio (Alien, Júnior Meneses, Karla Rocha, Emanuela Moreira) por usar tons quentes e vibrantes em vez da linguagem mais corporativa do setor. O vídeo-selfie e o conteúdo "cara a cara com a câmera" são o centro da prova social, refletido no elemento gráfico de assinatura (o "reel stack").

---

## 2. Cor

### 2.1 Paleta principal

| Token | Hex | Uso |
|---|---|---|
| `--cream` | `#FFF6EC` | Fundo geral da página |
| `--paper` | `#FFFFFF` | Fundo de cards, formulário, seção "Sobre" e "Como funciona" |
| `--coral` | `#FF6A52` | Cor primária de ação (botões, CTA, WhatsApp flutuante substituto de marca) |
| `--coral-deep` | `#E8512F` | Hover/estado ativo do coral; texto de destaque (eyebrow, preços) |
| `--rose` | `#BE5568` | Cor secundária; gradientes, seção "Área de atuação" |
| `--rose-deep` | `#9C4054` | Texto de link/ação secundária; foco de acessibilidade |
| `--mustard` | `#F0A83B` | Acento terciário; detalhes, bullets, gradiente do card 2 |
| `--mustard-deep` | `#D18F26` | Números da seção "Como funciona"; hover de navegação |
| `--ink` | `#2B2019` | Texto principal (nunca preto puro) |
| `--ink-soft` | `#5B4B42` | Texto secundário / parágrafos de apoio |
| `--line` | `rgba(43,32,25,0.12)` | Bordas sutis, divisores |

### 2.2 Regra de uso
- **Nunca** usar preto puro (`#000`) nem branco frio isolado como fundo grande — sempre `--cream` ou `--paper`.
- Gradientes usam sempre 2–3 cores da paleta em diagonal (`135°–160°`), nunca cores fora dela. Combinações já validadas:
  - Coral → Rosa queimado (`--coral` → `--rose-deep`)
  - Mustarda → Coral escuro (`--mustard` → `--coral-deep`)
  - Rosa → Tinta (`--rose` → `--ink`)
- Fundos escuros de seção (ex. "Financiamento sem medo") usam `--ink` sólido com texto em `--cream`, nunca cinza neutro.

---

## 3. Tipografia

| Papel | Fonte | Peso | Onde |
|---|---|---|---|
| Display / títulos | **Fredoka** | 600–700 | H1–H4, logotipo, números de etapas, preços |
| Corpo / texto corrido | **Nunito Sans** | 400 (texto), 700–800 (labels, botões) | Parágrafos, formulário, navegação |

- Import via Google Fonts: `Fredoka:wght@400;500;600;700` + `Nunito Sans:ital,opsz,wght@0,6..12,400;0,6..12,600;0,6..12,700;0,6..12,800;1,6..12,600`
- Corpo de texto: `17px` / `line-height: 1.6`
- H1 responsivo: `clamp(34px, 5vw, 58px)`, `line-height: 1.08`
- `letter-spacing: -0.01em` em todos os títulos (leve aperto, dá acabamento premium sem perder o clima descontraído)
- Texto nunca em preto: títulos usam `--ink`, corpo secundário usa `--ink-soft`

---

## 4. Espaçamento, raio e sombra

| Token | Valor | Uso |
|---|---|---|
| `--radius` | `22px` | Cards grandes (imóveis, depoimentos) |
| `--radius-sm` | `14px` | Chips, inputs |
| Seções (blocos coloridos) | `44px` desktop / `28px` mobile | "Sobre", "Financiamento", "Como funciona", "Áreas" |
| Botões / chips | `999px` (pill total) | Todos os CTAs e badges |
| `--shadow` | `0 18px 40px rgba(43,20,10,0.10)` | Elevação padrão de cards e formulário |
| Padding de seção | `110px 0` desktop / `64px 0` mobile | Ritmo vertical entre blocos |
| Largura máxima de conteúdo | `1140px` (`.wrap`), padding lateral `24px` (`18px` em telas ≤520px) | Container geral |

---

## 5. Componentes

### 5.1 Botões
- **Primário** (`.btn-primary`): fundo `--coral`, texto branco, sombra colorida `rgba(255,106,82,.32)`, eleva `-3px` no hover.
- **Secundário** (`.btn-secondary`): contorno `--ink`, transparente; no hover inverte para fundo `--ink` sólido.
- Todos os botões são pill (`border-radius: 999px`), peso de fonte `800`, ícone opcional à esquerda (18px).

### 5.2 Chips / eyebrows
- Etiqueta pequena maiúscula (`.eyebrow`), fundo coral a 10% de opacidade, bolinha mostarda antes do texto. Usada para abrir cada seção ("Financiamento sem medo", "Bastidores" etc).

### 5.3 Cards de imóvel (`.prop-card`)
- Fundo `--paper`, borda `1px solid --line`, `border-radius: 22px`, sombra padrão.
- Topo: bloco de imagem 170px com gradiente de marca + ícone de contorno branco (78% do bloco) + badge de categoria (pill branco, canto superior esquerdo).
- Hover: eleva `-6px`, sombra mais forte.

### 5.4 Formulário
- Fundo `--paper`, `border-radius: 22px`, padding `36px` (26px mobile).
- Inputs com fundo `--cream`, borda `1.5px solid --line`; foco troca borda para `--coral` e fundo para branco.

### 5.5 Depoimentos
- Estrelas em ícone SVG preenchido (`--mustard-deep`), nunca emoji.
- Avatar ilustrado (círculo com silhueta simples), cor de fundo variando entre coral / mustarda / rosa por card.

### 5.6 Destaques estilo "Stories" (`.hl`)
- Anel cônico multicolor (`coral → mustard → rose`) ao redor de um círculo com ícone de contorno central. Usado na seção "Bastidores".

---

## 6. Elemento de assinatura: Reel Stack

Três cartões verticais (proporção `212:390`, como um story do Instagram), levemente rotacionados (`-8°`, `+6°`, `-3°`) e sobrepostos, cada um com:
- Gradiente de marca de fundo
- Ilustração simples de pessoa (silhueta flat branca)
- Botão de play (círculo translúcido + ícone sólido)
- Legenda curta (Fredoka 14px) + tag em caps (11px)

Esse padrão é o principal diferencial visual da marca e deve se repetir em qualquer novo material (posts, banners, outras páginas) sempre que houver espaço para reforçar o conteúdo em vídeo-selfie.

---

## 7. Iconografia

Sistema próprio de **ícones de linha** (não emoji), `stroke: currentColor`, `stroke-width: 1.8`, cantos arredondados (`stroke-linecap/linejoin: round`), guardados como `<symbol>` reutilizáveis via `<use>`.

Ícones no set atual: chat, câmera (Instagram), carteirinha (CRECI), casa, terreno, prédio, árvore/lote, chave, pessoas/família, vídeo, localização, documento, seta, estrela (preenchida), X.

**Regra:** qualquer ícone novo deve seguir o mesmo peso de traço e estilo arredondado — nunca misturar com ícones preenchidos sólidos ou emojis nativos.

---

## 8. Logotipo

Marca circular com gradiente diagonal `--coral → --rose-deep`, contendo um pictograma de casa estilizado com um círculo central (referência a porta/chave). Acompanhado do lockup tipográfico:

```
Karine Mesquita          ← Fredoka 700, 19px
CORRETORA DE IMÓVEIS     ← Nunito Sans 800, 10.5px, caps, tracking .09em, cor coral-deep
```

Usar sempre os dois elementos juntos (símbolo + lockup) no cabeçalho e rodapé; o símbolo isolado pode ser usado como favicon ou avatar de redes sociais.

---

## 9. Ilustração / imagens fictícias

Enquanto não há banco de fotos reais, todo conteúdo visual segue um estilo **flat, geométrico, em silhueta**, nas cores da paleta (nunca fotografia stock genérica nem clip-art fora do sistema):
- Figuras humanas: cabeça circular + corpo em forma de sino, sem rosto detalhado.
- Cenas de imóvel: ícone de linha grande (mesmo set da seção 7) sobre fundo em gradiente.

Assim que houver fotos/vídeos reais da Karine e dos imóveis, essas ilustrações devem ser substituídas mantendo as mesmas proporções (retrato `4:5` na seção Sobre, vertical `212:390` nos reels, `170px` de altura nos cards de imóvel).

---

## 10. Tom de voz (aplica-se a todo texto do site)

Descontraído, autêntico e próximo, como uma amiga que entende do assunto. Regras práticas:
- Frases curtas, sem jargão financeiro/imobiliário sem explicação.
- Humor leve para desarmar o medo do financiamento, nunca deboche.
- Evitar travessão (—); preferir vírgula ou ponto para pausas.
- CTAs sempre em primeira pessoa do ponto de vista do cliente ("Quero meu diagnóstico grátis", "Quero saber mais").

---

## 11. Grade responsiva

| Breakpoint | Comportamento |
|---|---|
| `> 920px` | Layout completo de 2 colunas (hero, sobre, financiamento, contato) |
| `≤ 920px` | Colunas empilham em 1; navegação principal oculta (ideal para menu mobile futuro); seções reduzem padding para `64px` |
| `≤ 520px` | Grade de etapas ("Como funciona") vira 1 coluna; reel-stack reduz para `max-width: 280px` |

**Regra crítica de estabilidade:** qualquer elemento com filhos `position: absolute` (como o reel-stack) precisa de `width` explícito (não confiar em `margin:auto` sozinho) para não colapsar em 0px no mobile — bug já identificado e corrigido nesta build.

---

## 12. Arquivo de tokens

Um arquivo `tokens.css` com todas as variáveis de cor, raio e sombra está incluso separadamente para reuso rápido em outros projetos (colar direto no `:root` de qualquer novo site do mesmo cliente ou de identidade semelhante).
