# Destrinchar o produto em cenas

Este é o método que separa um site imersivo de um site genérico. Em vez de "colocar umas animações", você parte do próprio produto e pergunta: **o que dá para simular dele?**

## Passo 1 — Liste o que o produto É

Quebre em quatro camadas:

| Camada | Pergunta | Exemplo (Coca-Cola) |
|---|---|---|
| Física | Que formas e objetos existem? | garrafa de vidro, lata, tampa, anel da lata, copo, gelo |
| Ação | Que momentos acontecem com ele? | abrir a tampa, puxar o anel, servir, brindar, beber |
| Sensorial | O que se vê, ouve, sente? | gás, bolhas subindo, gotas de condensação, gelado, "tssss" |
| Simbólica | O que ele representa? | felicidade, encontro, verão, vermelho icônico |

Para serviços, use o objeto e o resultado do serviço. Dentista: sorriso, escova, luz do consultório, o "antes e depois". Advocacia: papel, assinatura, martelo, balança, a tranquilidade do caso resolvido. Academia: barra, suor, respiração, o corpo em movimento.

## Passo 2 — Transforme cada item em cena

Para cada item, pergunte: **como isso se move na tela com a rolagem?**

Exemplos Coca-Cola:
- **Abertura da garrafa:** a tampa gira e salta conforme o usuário rola; o gás escapa em partículas.
- **Líquido caindo:** sequência de frames de um vídeo do líquido sendo servido, controlada pelo scroll.
- **Bolhas subindo:** partículas WebGL que sobem no fundo da seção, acelerando quando o mouse passa.
- **Condensação:** gotas reais (vídeo/imagem) escorrendo sobre a lata em close.
- **Refrescância:** transição em que a tela "congela" (blur + tom azulado) antes da próxima cena.
- **Lata girando:** modelo 3D da lata que gira e muda de ângulo a cada seção, acompanhando o texto.

## Passo 3 — Apresente o cardápio

Mostre de 5 a 8 ideias no formato:

```
1. Abertura da garrafa — a tampa gira e salta com o scroll, gás escapando. Sensação: expectativa, "ahh".
2. ...
```

Pergunte: quais te animam? Quer combinar? Tem outra ideia? Se a pessoa trouxer a ideia dela, ajude a detalhar:
- Em que momento do site aparece?
- O que dispara? (scroll, clique, mouse, carregamento)
- Quanto dura e como termina?
- Que asset precisa? (vídeo, foto, modelo 3D)

## Passo 4 — Escolha o protagonista

Escolha **uma** cena protagonista: a mais ligada à sensação do briefing e a mais memorável. Normalmente fica no hero (topo) ou logo depois. As outras são apoio. Avise a pessoa: um protagonista bem feito vale mais que dez efeitos medianos.

## Como cada ideia vira realidade (sem visual inventado)

| Ideia | Como fazer de verdade |
|---|---|
| Objeto girando/se transformando | Modelo 3D (GLB) com Three.js, ou sequência de frames de um vídeo 360° |
| Líquido, fumaça, fogo, tecido | Vídeo real ou gerado por IA, tocado pelo scroll ou em loop |
| Bolhas, poeira, brilho, faíscas | Partículas WebGL (Three.js) |
| Abertura/explosão do produto | Sequência de frames (canvas) controlada pelo scroll |
| Close de textura | Foto em alta com zoom e parallax |
| Antes e depois | Duas fotos reais com máscara/slider controlado pelo scroll |

Nunca resolva uma ideia desenhando o produto em SVG ou com formas CSS. Se o asset não existir, ele entra na lista de assets para a pessoa buscar ou gerar.
