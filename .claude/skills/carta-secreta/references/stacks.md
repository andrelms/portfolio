# Linguagens, bibliotecas e caminhos

Explique cada tecnologia em uma frase simples, sempre ligada a um efeito do roteiro. A pessoa não precisa virar programadora, mas precisa saber o que cada peça faz.

## O básico (o que é o quê)

- **HTML:** o esqueleto. Diz o que existe na página: títulos, textos, imagens, botões.
- **CSS:** a roupa. Cores, fontes, tamanhos, posições, layout no celular e no computador.
- **JavaScript (JS):** o movimento e o comportamento. Animações, cliques, formulários.

## Bibliotecas do site imersivo

| Biblioteca | Para que serve | Exemplo de uso |
|---|---|---|
| **GSAP** | Motor de animação. Move qualquer coisa com curvas suaves e timelines. | Título entrando, elementos em sequência |
| **ScrollTrigger** (GSAP) | Liga a animação à rolagem: a pessoa "controla o vídeo com o dedo". | Cenas presas, sequência de frames, parallax |
| **SplitText** (GSAP) | Divide textos em linhas/palavras/letras para animar cada parte. | Títulos revelados linha por linha |
| **Flip** (GSAP) | Anima um elemento mudando de lugar/tamanho sem pulos. | Produto viajando entre seções |
| **Lenis** | Rolagem suave com inércia. | Sensação premium em todo o site |
| **Three.js** | 3D e partículas no navegador (WebGL). | Lata 3D girando, bolhas, gás |
| **Spline** (opcional) | Criar e exportar cenas 3D sem código. | 3D simples para quem é leigo |

Todos os plugins do GSAP (incluindo SplitText e Flip) são gratuitos.

## Caminho Leve (leigo / app do Claude)

- **Um único arquivo `index.html`** com CSS e JS dentro.
- Bibliotecas carregadas por CDN (links `<script>` de cdnjs ou jsdelivr) — nada para instalar.
- Assets numa pasta `assets/` ao lado do HTML.
- **Deploy:** Netlify Drop — a pessoa arrasta a pasta do site para a página do Netlify Drop e recebe um link na hora. Para domínio próprio, conecte nas configurações do Netlify.
- Formulário sem back-end: botão para WhatsApp (`https://wa.me/55DDDNUMERO?text=...`), ou serviço de formulário (Formspree, Netlify Forms) que manda por e-mail.

Explique cada passo do deploy como um tutorial: onde clicar, o que aparece, o que fazer se der erro.

## Caminho Pro (programa / Claude Code)

- **Next.js** (ou Vite + React) com componentes por cena (`Hero`, `CenaGelo`, ...).
- Instalação via npm: `gsap`, `@gsap/react`, `lenis`, `three` (e `@react-three/fiber` + `@react-three/drei` se quiser 3D em React).
- Design system em variáveis CSS ou Tailwind configurado com os tokens.
- **Deploy:** Vercel (conectar o repositório do GitHub; cada push publica).

## Quando precisa de back-end

Pergunte o que o site precisa **fazer**, e escolha o mínimo:

| Necessidade | Solução simples | Solução robusta |
|---|---|---|
| Receber contatos | WhatsApp / Formspree / Netlify Forms | API própria + banco |
| Guardar cadastros | Google Sheets via Apps Script | Supabase (banco + login pronto) |
| Login de usuário | — | Supabase Auth / Clerk |
| Pagamento | Link de pagamento (Mercado Pago, Stripe, Hotmart) | Checkout integrado (Stripe/Mercado Pago API) |
| Painel administrativo | Planilha | Supabase + painel em Next.js |

Explique o custo de esforço de cada opção. Na dúvida, comece simples — dá para evoluir depois.
