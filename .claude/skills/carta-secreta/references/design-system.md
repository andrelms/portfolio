# Design System

O design system é o conjunto de decisões visuais que todo o site obedece. Ele vem do briefing (público + 3 palavras de sensação) e do produto, nunca de um padrão.

## O que definir

### Paleta
- 1 cor de fundo principal, 1 de fundo alternativo (para alternar cenas), 1 de texto, 1 de texto secundário, 1 de destaque (CTA), e no máximo 1–2 de apoio.
- Diga a **função** de cada cor. Se a marca tem cores oficiais, parta delas.
- Teste contraste: texto sobre fundo precisa ser legível (WCAG AA).

### Tipografia
- 1 fonte de títulos com personalidade + 1 fonte de texto legível. Use fontes reais (Google Fonts, Fontshare ou as da marca).
- Escolha pela sensação: elegância → serifada de alto contraste; força/esporte → grotesca condensada pesada; tecnologia → grotesca geométrica; artesanal → serifada com textura.
- Escala: títulos de hero grandes de verdade (pode passar de 10vw em layouts editoriais), com saltos claros entre níveis. Use `clamp()` para responsividade.

### Espaço e grid
- Escala de espaçamento (ex.: 4, 8, 16, 24, 40, 64, 104, 168 px).
- Grid de colunas (12 no desktop, 4 no celular) e margens laterais.
- Sites premium respiram: espaço generoso é luxo.

### Formas e superfícies
- Raio de borda (0 para editorial/premium, arredondado para amigável — escolha pelo público).
- Sombras, bordas, texturas (grão, ruído) se fizer sentido.

### Imagem
- Estilo: fotos reais recortadas, tela cheia, 3D, vídeo, preto e branco, tratamento de cor.
- Direção de luz e enquadramento (close de textura, produto flutuando, pessoas em uso).

### Movimento
- Curva principal (ex.: `power3.out` para entradas, `expo.inOut` para transições de cena).
- Durações base (ex.: entradas 0.8–1.2s, micro-interações 0.3s).
- Distância e direção padrão das entradas (ex.: sobe 60px com fade; texto revela por linha).
- Isso dá unidade: todos os elementos se movem com a mesma "personalidade".

## Formato de entrega

Entregue como variáveis CSS prontas + uma explicação curta de cada escolha:

```css
:root {
  --bg: #0b0b0b;          /* fundo das cenas principais */
  --bg-alt: #e10600;      /* cenas de impacto (vermelho da marca) */
  --text: #f5f1ea;
  --text-muted: #a8a29a;
  --accent: #ffffff;      /* CTAs */
  --font-display: "Anton", sans-serif;
  --font-body: "Inter Tight", sans-serif;
  --ease-in: cubic-bezier(.16,1,.3,1);
  --dur-enter: 1s;
  /* ...espaçamentos, raios, etc. */
}
```

Se possível, mostre um preview visual (paleta, tipografia aplicada a um título real, um botão) para a pessoa aprovar junto com o wireframe.

## Anti-genérico — evite sempre

- Inter/Roboto/Arial como fonte de título sem motivo.
- Gradiente roxo/azul neon, glassmorphism por padrão, cards arredondados com sombra suave em todas as seções.
- Ícones de emoji, ilustrações SVG de "pessoinhas" ou de produto desenhado à mão.
- Todas as seções com o mesmo layout centralizado.
- Hero com "título + subtítulo + dois botões + imagem à direita" sem nenhuma ideia.
