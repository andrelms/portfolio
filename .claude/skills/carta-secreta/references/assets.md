# Assets — nomear, buscar e gerar

Regra de ouro: **nunca inventar visual.** Produto, pessoas, objetos, cenários e ilustrações vêm de fotos, vídeos, 3D ou IA de qualidade. SVG feito à mão só para ícones simples de interface e o logo oficial.

## Lista de assets (entrega da Carta 2)

Monte uma tabela que a pessoa possa seguir como checklist:

```
| Arquivo | O que é | Formato / tamanho | Onde conseguir | Cena |
|---|---|---|---|---|
| hero-lata-frente.png | Lata de frente, fundo transparente | PNG, 2000px de altura | Foto do cliente → remover fundo | 1 |
| gelo-close.mp4 | Close de cubos de gelo caindo | MP4, 1080p, 5–8s, sem áudio | Pexels ("ice cubes slow motion") ou IA | 2 |
| lata-360/frame_0001.webp … 0120 | Lata girando 360° | WebP, 120 frames, 1600px | Vídeo 360° → cortar em frames | 3 |
| lata.glb | Modelo 3D da lata | GLB, < 5MB | Sketchfab (checar licença) ou modelar | 3 |
```

Nomes em minúsculas, com hífen, sem acento, descrevendo o conteúdo. Isso facilita o código e a pessoa não se perde.

## Onde buscar

- **Do próprio cliente/marca:** sempre a primeira opção. Peça fotos de produto, kit de imprensa, vídeos, logo em vetor.
- **Fotos e vídeos gratuitos:** Unsplash, Pexels, Pixabay, Mixkit. Ensine a buscar em inglês e com termos de câmera ("macro", "slow motion", "studio shot", "black background").
- **Bancos pagos/premium:** Freepik, Envato Elements, Adobe Stock.
- **Modelos 3D:** Sketchfab (filtrar por "downloadable" e licença), Poly Haven (ambientes e texturas), Spline (modelar simples no navegador).
- **Fontes:** Google Fonts, Fontshare.

## Gerar com IA

Quando não existir o asset, escreva o **prompt pronto** para a pessoa usar em um gerador de imagem ou vídeo. Um bom prompt de produto tem: objeto, ângulo, luz, fundo, material, estilo de câmera, proporção.

Exemplo:
```
Lata de refrigerante vermelha coberta de gotas de condensação, vista frontal levemente de baixo,
luz de estúdio lateral dura, fundo preto puro, reflexos metálicos realistas, fotografia de produto
macro, 8k, proporção 4:5
```

Para vídeos (líquido, fumaça, gelo), peça movimento lento, fundo neutro e câmera fixa — fica mais fácil de usar em scroll.

## Preparar os arquivos

- **Remover fundo:** remove.bg, ou o recurso de recorte do Canva/Photoshop.
- **Comprimir imagens:** Squoosh (converter para WebP/AVIF).
- **Vídeo em frames:** ezgif (online) ou, para quem usa terminal, `ffmpeg -i video.mp4 -vf fps=30 frames/frame_%04d.webp`.
- **Comprimir vídeo:** HandBrake, ou ffmpeg. Vídeo de fundo: sem áudio, até ~3–5MB.
- **Modelo 3D pesado:** gltf.report para comprimir (Draco).

## Enquanto o asset não chega

Use um placeholder **neutro com o nome do arquivo escrito** (`[hero-lata-frente.png]`), no tamanho certo, para não quebrar o layout. Nunca coloque um desenho "parecido" no lugar — ele acaba ficando no site final.
