# Carta Secreta — Carta 3: Linguagens (stack)

O gerador estático atual continua: `build.mjs` monta HTML semântico com SEO técnico (schema.org, sitemap, Open Graph, llms.txt), e a Vercel publica a cada push. Sobre essa base entram só estas peças:

| Peça | Para que serve neste site |
|---|---|
| **HTML + CSS (variáveis do design system)** | o esqueleto e a "roupa": papel quente, azul do terno e vinho do bordado em todas as páginas |
| **GSAP** | o motor que move tudo com as mesmas curvas: entradas que sobem e o retrato do hero que abre de uma faixa fina |
| **ScrollTrigger** | liga a animação à rolagem: prende as cenas da queda livre, dos cases e do giro 360°, e quem rola "controla o vídeo com o dedo" |
| **SplitText** | divide os títulos em linhas para cada uma subir de dentro de uma máscara |
| **Lenis** | rolagem suave com inércia: a sensação de deslizar |
| **Canvas 2D + sequência de frames (WebP)** | desenha o salto (80 frames) e o giro do escritório (88 frames) frame a frame, conforme a rolagem; mais leve e preciso que "pular" dentro de um MP4 |
| **Fontes self-hosted (Fraunces + Hanken Grotesk, OFL)** | sem depender do Google Fonts na hora de abrir a página |

Todas as bibliotecas ficam em `public/assets/vendor/`, servidas pelo próprio site (sem CDN). Os plugins do GSAP são gratuitos pela licença padrão da GSAP.

**Back-end:** nenhum. O contato continua sendo WhatsApp (botões + formulário que monta a mensagem), e-mail e telefone.

**Degradação:** sem JavaScript, ou com "reduzir movimento" ligado no sistema, a classe `motion` não entra e tudo aparece estático: o giro 360° vira a foto final (o André de frente) com o CTA visível.
