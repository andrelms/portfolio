# Repertório de efeitos

O objetivo principal: **as seções parecem um vídeo rolando.** Cada cena entra, acontece e passa a vez para a próxima com fluidez. Os efeitos de produto (Carta 2, destrinchar) são o tempero; as transições e entradas são a base.

Os efeitos são ponto de partida, não receita. Sempre pergunte à pessoa o que ela imagina, ofereça opções do repertório e adapte ao produto.

## 1. Base de fluidez (todo site tem)

- **Rolagem suave (Lenis):** o scroll ganha inércia, como deslizar. Sem isso, nada parece premium.
- **Entradas coreografadas:** elementos não aparecem todos juntos. Título primeiro, depois texto, depois imagem, depois botão, com pequenos atrasos (stagger 0.08–0.15s).
- **Curvas consistentes:** use as curvas do design system em tudo.
- **Respeitar `prefers-reduced-motion`:** quem desativa animações no sistema vê a versão estática.

## 2. Entradas de elementos

- **Texto revelado por linha/palavra/letra:** SplitText do GSAP; cada linha sobe de dentro de uma máscara. Ótimo para títulos.
- **Fade + deslize direcional:** elementos entram da esquerda para a direita, de baixo para cima, alternando por seção para criar ritmo.
- **Revelação por máscara (clip-path):** a imagem "abre" de um retângulo fino até tela cheia, ou de um círculo no centro.
- **Escala + desfoque:** a imagem vem de 1.2x com blur e assenta em 1x nítida.
- **Contadores:** números sobem até o valor final quando aparecem (bom para provas: "+3.000 clientes").
- **Linhas e traços desenhando:** divisórias e sublinhados que se desenham com o scroll.

## 3. Transições entre cenas (o "vídeo")

- **Cena presa (pin) com scrub:** a seção fica parada enquanto a rolagem controla uma animação dentro dela. É a ferramenta mais importante.
- **Zoom através:** a câmera "entra" num elemento (ex.: na lata) e ele vira o fundo da próxima cena.
- **Troca de cor de fundo:** o fundo muda suavemente de cor ao trocar de cena, sem corte seco.
- **Sobreposição (stacking):** a próxima seção sobe por cima da anterior como uma carta deslizando.
- **Cortina/wipe:** um bloco de cor varre a tela e revela a cena seguinte.
- **Elemento viajante:** o mesmo objeto (produto, logo) atravessa várias seções mudando de posição, tamanho e ângulo — dá continuidade de filme. Use Flip ou uma timeline única.
- **Scroll horizontal:** dentro de uma cena presa, o conteúdo anda para o lado (bom para linha do tempo, coleção, etapas).
- **Parallax em camadas:** fundo, meio e frente se movem em velocidades diferentes, criando profundidade.

## 4. Efeitos de produto (ligados ao destrinchar)

- **Sequência de frames (image sequence):** um vídeo cortado em frames desenhados num canvas, controlado pelo scroll. Faz o produto girar, abrir, explodir em peças. Efeito estilo Apple.
- **Modelo 3D (Three.js + GLB):** produto real em 3D que gira, muda de ângulo e reage ao mouse; com luz e reflexo realistas.
- **Partículas (Three.js):** bolhas, poeira, faíscas, gás, fumaça estilizada, partículas que formam o logo.
- **Vídeo controlado pelo scroll ou em loop:** líquido, fumaça, fogo, tecido, textura — tudo que é difícil simular fica melhor em vídeo real.
- **Shaders (WebGL):** distorção de imagem ao passar o mouse, ondulação líquida, transição "derretendo" entre imagens. Use com moderação e só no caminho Pro, ou com exemplos testados.

## 5. Micro-interações

- **Cursor personalizado:** um círculo que cresce sobre links e mostra "ver" ou "arrastar".
- **Botões magnéticos:** o botão é atraído levemente pelo cursor.
- **Hover em imagens:** zoom suave, troca de imagem, revelação de texto.
- **Menu em tela cheia** com entrada coreografada dos links.

## 6. Carregamento (preloader)

- Contador de 0 a 100 ou logo se montando, terminando numa transição que já revela o hero. Só use se o site tiver assets pesados; ele precisa durar pouco (até ~2s).

## Como montar a coreografia de uma cena

Para cada cena do roteiro, defina:
1. **Entrada:** como a cena e seus elementos aparecem.
2. **Durante:** o que acontece enquanto a pessoa rola (cena presa? parallax? produto girando?).
3. **Saída/transição:** como ela passa a vez para a próxima.

Alterne direções e intensidades entre cenas: uma cena intensa (presa, com produto) seguida de uma mais calma (texto + prova) cria ritmo, como num filme.

## Celular

- Mantenha a fluidez, reduza camadas. Cenas presas longas cansam no celular: encurte.
- Troque 3D pesado por sequência de frames menor ou vídeo.
- Hover não existe: transforme em animações por scroll ou toque.
- Teste num celular real ou no modo responsivo do navegador.
