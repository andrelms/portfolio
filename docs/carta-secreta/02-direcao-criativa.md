# Carta Secreta — Carta 2: Direção Criativa

Sensação aprovada: **humano · próximo · sério**. Protagonista: **Escritório 360° até o CTA**. Escopo: Home imersiva + todas as páginas no visual novo, sem mudar URLs nem SEO.

## 2.1 O produto destrinchado

| Camada | O que existe |
|---|---|
| Física | o próprio André (rosto, terno azul, punho, relógio), a mesa do escritório, o cubo isométrico do logo bordado |
| Ação | virar-se para o cliente, ajustar o punho antes da reunião, o salto (decidir sem dados) e o pouso na mesa com o notebook |
| Sensorial | luz natural de escritório, tecido, café, silêncio de quem está ouvindo |
| Simbólica | alguém que olha nos seus olhos e responde pelo número; consultor com nome, rosto e telefone |

**A ideia central:** a maioria das consultorias se esconde atrás de logos e "nós". Aqui o site inteiro é o André **se virando para você**. No fim da página, o giro de 360° do escritório é tocado pela rolagem: ele começa de perfil, passa de costas e termina **olhando nos olhos do visitante**, bem quando aparece o convite para a conversa.

## 2.2 Design System (tokens)

```css
:root {
  /* Paleta: papel quente do escritório + azul do terno + vermelho do bordado */
  --paper:     #f4efe7;  /* fundo principal: claro, quente, "próximo" */
  --paper-2:   #ebe4d8;  /* fundo alternativo para alternar cenas calmas */
  --ink:       #18202c;  /* texto principal (azul quase preto) */
  --ink-2:     #4f5662;  /* texto secundário (AA sobre --paper: 7,0:1) */
  --navy:      #17284a;  /* cenas de impacto e prova, o azul do terno */
  --navy-ink:  #eef0f4;  /* texto sobre navy */
  --wine:      #8f2b2f;  /* destaque e CTA, o vermelho do cubo bordado (AA com branco: 7,6:1) */
  --line:      #d6cdbf;  /* fios e divisórias */

  /* Tipografia */
  --display: "Fraunces", Georgia, serif;           /* serifada suave (eixo SOFT): séria, mas com calor humano */
  --body:    "Hanken Grotesk", system-ui, sans-serif; /* grotesca humanista, muito legível */
  --fs-hero: clamp(2.8rem, 7.2vw, 7.4rem);
  --fs-h2:   clamp(2.1rem, 4.6vw, 4.4rem);
  --fs-h3:   clamp(1.3rem, 1.8vw, 1.6rem);
  --fs-body: clamp(1.0625rem, 1.05vw, 1.1875rem);   /* nunca abaixo de 17px */

  /* Espaço e grid: 12 colunas no desktop, 4 no celular */
  --s1: 4px; --s2: 8px; --s3: 16px; --s4: 24px; --s5: 40px; --s6: 64px; --s7: 104px; --s8: 168px;
  --max: 1320px; --gutter: clamp(20px, 4vw, 56px);

  /* Formas: editorial, sem cartão arredondado com sombra */
  --radius: 2px;   /* quase reto; o único "redondo" é o botão (pílula) e o retrato */
  --grain: url(/assets/img/grao.png); /* textura de papel muito sutil */

  /* Movimento: calmo e assentado, como alguém que não tem pressa de te vender */
  --ease-in:   cubic-bezier(.16, 1, .3, 1);   /* GSAP: power3.out / expo.out nas entradas */
  --ease-move: cubic-bezier(.65, 0, .35, 1);  /* GSAP: expo.inOut nas transições de cena */
  --dur-enter: .9s;  --dur-micro: .3s;  --stagger: .09s;
  --rise: 48px;      /* entradas sobem 48px com fade; títulos revelam por linha dentro de máscara */
}
```

**Por quê:** fundo claro e quente (em vez do preto com dourado de hoje) é o que muda a percepção de "luxo distante" para "próximo". O azul e o vinho saem do terno e do cubo bordado, que são assets reais da marca. A Fraunces dá seriedade de editorial com curvas suaves, e a Hanken Grotesk mantém o texto leve. Sem Inter nos títulos, sem gradiente e sem grade de cards iguais.

**Imagem:** só fotos e vídeos reais do André, sempre com tratamento quente e enquadramento de retrato. Nada de ícone "gráfico de barras" decorativo: os serviços viram lista editorial numerada.

## 2.3 Roteiro de cenas (Home)

```
CENA 1 — "Com nome e rosto" (hero, 100vh)
Entrada: o título (Fraunces, gigante) revela por linha; o vídeo do André olhando para a câmera abre de uma faixa fina até o retrato (clip-path).
Durante: o vídeo roda em loop; a rolagem afasta o título devagar (parallax 0.85) enquanto o retrato sobe mais rápido.
Saída: o retrato encolhe e o fundo escurece para o navy da próxima cena (troca de cor, sem corte).
Texto: H1 "Consultoria de dados e IA com nome, rosto e telefone." / apoio "Sou o André. Há mais de 15 anos transformo números confusos em decisões claras para diretorias de saúde, jurídico, varejo e indústria." / CTA "Agendar conversa de 30 min" + "Ver cases".
Asset: andre-hero-9x16.mp4
Conversão: em 3 s, o visitante entende quem é, o que faz e como falar com ele.

CENA 2 — "Queda livre" (navy, cena presa ~180vh no desktop, 120vh no celular)
Entrada: frase por palavra: "Sem dados confiáveis, gestão é queda livre."
Durante: o vídeo do salto (avião → queda → pouso na mesa com notebook) é tocado pela rolagem; três dores aparecem uma a uma: "Cada área com a sua planilha" · "Painel que demora minutos" · "Reunião que vira debate de número".
Saída: no pouso (o André na mesa), entra "Eu cuido da base para você decidir com os pés no chão" e o fundo volta para --paper com uma cortina subindo.
Asset: andre-salto-9x16.mp4 (frames ou currentTime controlado pela rolagem)
Conversão: espelhar a dor do briefing.

CENA 3 — "O que eu faço, em português claro" (paper)
Entrada: lista editorial numerada 01–06; cada linha entra da esquerda com o fio desenhando.
Durante: no hover (ou ao chegar ao centro no celular), a linha abre o resumo e o "para quem é".
Saída: stacking: a cena de provas sobe por cima como uma carta.
Asset: nenhum (tipografia).
Conversão: benefícios antes de ferramentas.

CENA 4 — "Números de quem já fez em produção" (navy)
Entrada: contadores 15+ anos · ~1,5 bi de linhas · +10 mil processos · 7 setores.
Durante: faixa com nomes de clientes deslizando devagar (Dell (parceria), Unimed POA, FIERGS, Dufrio, Futuro Previdência, Eichenberg & Lobato).
Saída: troca de cor para --paper-2.
Conversão: provas (objeção "aguenta projeto grande?").

CENA 5 — "Cases" (paper-2, cena presa com rolagem horizontal no desktop; lista vertical no celular)
Durante: 3 cases andam para o lado: número grande + desafio → solução → resultado.
Saída: o último case solta a cena e a próxima entra de baixo.
Conversão: prova concreta por setor.

CENA 6 — "Sob medida" (paper, coluna presa)
Entrada: vídeo do punho preso à esquerda; à direita, as 4 etapas do método passam com a rolagem.
Durante: cada etapa acende quando chega ao centro; um fio vertical vinho cresce com o progresso.
Saída: o vídeo se solta e dá lugar ao retrato.
Asset: andre-punho-9x16.mp4
Conversão: objeção "caixa-preta / dependência".

CENA 7 — "Prazer, André" (paper-2)
Entrada: retrato com escala 1.15 → 1 e desfoque saindo; texto curto em primeira pessoa; selo com o bordado do cubo.
Assets: andre-machado-consultor-dados.*, marca-bordada-andre-machado.*
Conversão: autoridade (PUCRS, 15 anos, setores regulados).

CENA 8 — "Dúvidas" (paper): FAQ calmo, respiro antes do clímax.

CENA 9 — PROTAGONISTA "Ele se vira para você" (navy, cena presa 320vh desktop / 220vh celular)
Entrada: tela escurece; o André aparece de perfil no escritório (frame 1).
Durante: a rolagem gira o André 360°, frame a frame (canvas). Falas em sequência:
  1. de perfil: "Aqui não tem call center."
  2. de costas: "Nem um time que você nunca vai conhecer."
  3. virando: "Tem uma mesa, um café e tempo para entender o seu negócio."
  4. de frente, olhando nos olhos: "Vamos conversar?" + CTA principal (WhatsApp) + telefone + Porto Alegre · atendimento em todo o Brasil.
Saída: a cena solta e o rodapé sobe.
Asset: escritorio-360/frame_0001…0088.webp (gerados de andre-escritorio-16x9.mp4, 0 s → 7,3 s)
Conversão: CTA final na hora de maior proximidade.
```

**Páginas internas** (Serviços, Cases, Sobre, Blog, Contato, Política): mesmo design system, com cabeçalho editorial (título em Fraunces revelado por linha), listas no lugar de cards e as mesmas entradas, mas sem cenas presas. O conteúdo, as URLs e o schema.org continuam iguais.

**Celular:** cenas presas mais curtas, o 360° vira um quadro 4:5 centrado no rosto, sem hover (abre ao chegar ao centro da tela) e WhatsApp flutuante. Com `prefers-reduced-motion`, tudo fica estático: o 360° mostra só o último frame (de frente) com o CTA.

## 2.4 Lista de assets

| Arquivo | O que é | Formato / tamanho | Onde conseguir | Cena | Status |
|---|---|---|---|---|---|
| andre-hero-9x16.mp4 | André olhando para a câmera | MP4 540×960, 10 s, mudo | já existe | 1 | ✅ |
| andre-salto-9x16.mp4 | Salto, queda e pouso na mesa | MP4 540×960, 30 s | já existe | 2 | ✅ |
| andre-punho-9x16.mp4 | Ajuste do punho e do blazer | MP4 540×960, 10 s | já existe | 6 | ✅ |
| andre-machado-consultor-dados.* | Retrato | AVIF/WebP/JPG | já existe | 7 | ✅ |
| marca-bordada-andre-machado.* | Cubo bordado | AVIF/WebP/JPG | já existe | 7 | ✅ |
| escritorio-360/frame_0001…0088.webp | Giro 360° frame a frame | WebP 960×540, ~88 frames, ~2 MB no total | gerado com ffmpeg a partir de andre-escritorio-16x9.mp4 | 9 | ✅ (gero eu) |
| grao.png | Textura de papel sutil | PNG 256×256 em mosaico, < 20 KB | gerado por script (ruído), não é ilustração | fundo | ✅ (gero eu) |
| fraunces / hanken-grotesk .woff2 | Fontes | woff2 latin, self-hosted | Google Fonts via @fontsource | todas | ✅ |
| *andre-escritorio-1920.mp4* | **Opcional:** versão 1920×1080 do giro | MP4 1080p | regerar no mesmo gerador do vídeo original | 9 | ⚠️ melhoria |

Observação: os vídeos de 540/960 px de largura ficam um pouco suaves em tela cheia de 1920 px. Se você tiver o original em 1080p do giro 360°, o protagonista fica mais nítido. O vídeo também tem uma marca ✦ do gerador no canto inferior direito; no canvas eu recorto com um zoom leve de ~6%.

## 2.5 Wireframe

`docs/carta-secreta/wireframe.html`: blocos cinza com os textos reais e o nome de cada asset.

---

## Revisão 2: o passeio (home imersiva)

Pedido: menos parecido com o site antigo, com interação 3D, tipografia cinética e um passeio do começo ao fim.

**Conceito:** uma nuvem de ~14 mil partículas (WebGL puro, 6,5 mil no celular) que fica fixa atrás da página e muda de forma a cada capítulo, contando a história do dado até a decisão:

| Capítulo | Forma | Mensagem |
|---|---|---|
| Início | cubo da marca (segue o mouse) | dados que viram decisão |
| Ruído | caos + letreiro de nomes de arquivo | todo dado começa bagunçado |
| Ordem | camadas bronze/prata/ouro | engenharia de dados |
| Clareza | barras 3D | Power BI e migração Qlik |
| Velocidade | rede neural | IA, automação, treinamento |
| Provas | número "1,5 bi" desenhado em pontos | resultados |
| Cases | anel/galáxia ao fundo | projetos |
| Método / FAQ | poeira suave | menos ruído para leitura |
| Quem | retrato do André feito de pontos | o rosto por trás |
| Conversa | se dissolve no giro 360° do escritório | CTA |

- **Tipografia cinética:** no título principal, cada letra muda o peso e a suavidade da Fraunces conforme a distância do cursor. Os títulos dos capítulos entram letra a letra, e o letreiro do capítulo Ruído anda com o scroll.
- **Navegação:** um trilho lateral numerado mostra em que capítulo a pessoa está. Também há cursor próprio e botões magnéticos.
- **Acessibilidade:** com movimento reduzido, ou sem WebGL, o canvas não aparece e todo o conteúdo continua legível e estático.
- **Código:** `src/assets/home3d.js`.
