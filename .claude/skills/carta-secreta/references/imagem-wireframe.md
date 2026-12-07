# Referências → Wireframe → Simulação

## Quando a pessoa manda um print ou link

Analise e devolva em blocos curtos:

1. **Estrutura:** ordem das seções e o papel de cada uma (hero, prova, benefício, oferta, CTA).
2. **Ritmo:** onde o site acelera (seções curtas, impacto) e onde respira (espaço vazio, texto longo).
3. **Tipografia:** estilo das fontes (serifada elegante, grotesca pesada, condensada...), contraste de tamanhos, caixa alta ou não.
4. **Cor e luz:** paleta dominante, fundo claro/escuro, uso de cor de destaque.
5. **Imagem:** fotos reais, 3D, vídeo? Recortadas, em tela cheia, com sombras?
6. **Movimento provável:** que efeitos o site deve ter (pelo print dá para deduzir: elementos fixos, textos grandes cortados, imagens sobrepostas indicam scroll animado).
7. **O que aproveitar e o que adaptar:** conecte com o briefing. "O hero com tipografia gigante funciona para o seu público jovem; já a paleta pastel não combina com 'ousado', vamos trocar."

Nunca copie a referência. Extraia os princípios e aplique à marca da pessoa.

Se o link for acessível e houver ferramenta para abrir páginas, visite o site para observar o movimento real.

## Wireframe

Gere um **HTML simples** que mostre a estrutura:

- Blocos em tons de cinza, com rótulo de cada cena (ex.: "CENA 2 — O gelo").
- **Textos reais** (títulos, subtítulos, CTAs) já escritos com base no briefing — o texto é parte da estrutura e é onde a conversão acontece.
- Caixas onde ficam os assets, com o **nome do arquivo** escrito dentro (ex.: `[lata-coca-frente.png]`), nunca um desenho substituto.
- Proporções aproximadas de cada seção (altura de tela, colunas) no desktop e no celular.

Se você estiver no app do Claude, mostre como artefato/visualização. No Claude Code, salve como `wireframe.html` e diga à pessoa como abrir no navegador.

## Simulação

Depois do wireframe, se a pessoa quiser sentir o ritmo, gere uma versão do mesmo HTML com:

- Rolagem suave (Lenis).
- As transições principais entre cenas rodando com GSAP + ScrollTrigger (entradas, cenas presas, saídas).
- Blocos cinza no lugar dos assets.

Assim ela aprova o **movimento** antes de você gastar tempo com o visual final. Essa é a parte que mais evita retrabalho.
