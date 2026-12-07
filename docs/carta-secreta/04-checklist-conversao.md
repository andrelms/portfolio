# Carta Secreta — Carta 4: checklist de conversão

✅ ok · ⚠️ ajustado ou parcial · ❌ falta algo seu

## Primeira tela (hero)
- ✅ Em 3 s fica claro quem é, o que faz e para quem: "Consultoria de dados e IA com nome, rosto e telefone" + o vídeo do André + a linha de apoio com setores e ferramentas.
- ✅ O título fala do desejo do público (um responsável de verdade), não é slogan vazio.
- ✅ CTA visível sem rolar no desktop e no celular ("Agendar conversa de 30 min"), mais o botão do WhatsApp no menu e flutuante.
- ✅ O protagonista fica no fim e não atrasa a mensagem; no hero, o vídeo abre em 1,5 s.

## Mensagem
- ✅ Cada objeção do briefing tem resposta: projeto grande (case de ~1,5 bi de linhas), caixa-preta (cena "Sob medida"), setor (7 setores e clientes nomeados), custo e começo (conversa de 30 min sem compromisso), LGPD (cena 7 e FAQ).
- ✅ Benefícios antes de ferramentas na lista de serviços.
- ✅ Títulos que contam a história sozinhos: problema → o que eu faço → provas → cases → método → quem sou → conversa.
- ✅ Primeira pessoa, tom próximo e sério.

## Provas e confiança
- ⚠️ Não há depoimentos com nome e foto. **Falta algo seu:** 2 ou 3 frases de clientes (com autorização) entram bem entre as cenas 5 e 6.
- ✅ Números concretos, com contadores.
- ✅ Nomes de clientes na faixa deslizante (logos oficiais exigiriam autorização).
- ✅ CNPJ no hero e no rodapé; endereço, horário e telefone reais.

## Ação
- ✅ Um CTA principal (WhatsApp) no hero, no meio (menu e botão flutuante) e no fim (cena 9).
- ✅ Botões que dizem o que acontece ("Chamar o André no WhatsApp").
- ✅ Formulário de contato com o mínimo de campos, que abre o WhatsApp.
- ✅ WhatsApp flutuante no celular.
- ✅ Links `wa.me` e `tel:` testados no build.

## Experiência
- ⚠️ Peso: hero leve (fontes pré-carregadas, pôster pré-carregado). Os frames das cenas presas (~1,3 MB + ~1,6 MB) só carregam quando a cena se aproxima.
- ✅ Celular com cenas adaptadas: salto e giro em quadro no topo, cenas presas mais curtas, cases com deslize lateral.
- ✅ Animações via transform/opacity/canvas, com scrub suavizado.
- ✅ `prefers-reduced-motion`: versão estática completa.
- ✅ Contraste AA (texto #18202c e #4f5662 sobre papel; branco sobre vinho #8f2b2f); corpo ≥ 17 px.

## Técnico
- ✅ Título, descrição, canonical, schema.org, sitemap e llms.txt mantidos (`npm run check`: 0 erros).
- ⚠️ As imagens de compartilhamento (og:*.png) e os ícones PNG ainda estão na paleta antiga (escura com dourado). O `favicon.svg` já foi atualizado. Para regerar os PNGs, rode `npm run assets` com a pasta `assets-src/` (ela não está no repositório).
- ✅ Alt nas imagens; os canvas são decorativos (`aria-hidden`) e o pôster com alt fica de reserva.
- ❌ Analytics: os eventos (`generate_lead`, `contact_click`) já disparam para o `dataLayer`, mas não há GA4/GTM instalado. Se for usar tráfego pago, passe o ID.
- ✅ Política de privacidade e redes funcionando.
