// Passeio 3D da Home — um único sistema de partículas (WebGL puro) atravessa o site inteiro.
// Os mesmos ~14 mil pontos de dados mudam de forma a cada capítulo:
//   cubo da marca → ruído → camadas bronze/prata/ouro → barras de painel → rede neural
//   → o número "1,5 bi" → galáxia → poeira → o rosto do André (amostrado da foto real).
// Sem WebGL, sem JS ou com "reduzir movimento", a página continua completa e estática.
(() => {
  const d = document;
  const root = d.documentElement;
  const home = d.querySelector('.journey');
  if (!home) return;
  const { gsap, ScrollTrigger, SplitText } = window;
  const motion = root.classList.contains('motion') && !!gsap && !!ScrollTrigger;
  const preloader = home.querySelector('.preloader');
  if (!motion) { if (preloader) preloader.remove(); return; }

  const mobile = matchMedia('(max-width: 920px)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // ======================================================================
  //  TIPOGRAFIA CINÉTICA
  // ======================================================================
  // Hero: cada letra ganha peso e suavidade conforme o cursor se aproxima
  const h1 = home.querySelector('.kinetic');
  let heroChars = [];
  if (h1 && SplitText) {
    const split = SplitText.create(h1, { type: 'words,chars', charsClass: 'kchar', wordsClass: 'kword' });
    heroChars = split.chars.map((el) => ({ el, w: 380, s: 50, tw: 380, ts: 50 }));
    gsap.set(h1, { visibility: 'visible' });
    gsap.set(split.chars, { yPercent: 115, rotate: 8, opacity: 0 });
  } else if (h1) gsap.set(h1, { visibility: 'visible' });

  // posição suavizada (mx…) que persegue o alvo (tmx…): mouse, dedo ou cursor fantasma
  let mx = -9999, my = -9999, nx = 0, ny = 0, mouseAct = 0;
  let tmx = -9999, tmy = -9999, tnx = 0, tny = 0, touching = false;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    tmx = e.clientX; tmy = e.clientY;
    tnx = (e.clientX / innerWidth) * 2 - 1;
    tny = -((e.clientY / innerHeight) * 2 - 1);
    mouseAct = 1;
  }, { passive: true });

  // Toque: o dedo faz o papel do mouse (letras, repulsão dos pontos e giro do cubo)
  let lastTouch = -1e9, tiltX = 0, tiltY = 0, hasTilt = false;
  const touchAt = (e) => {
    const p = e.touches && e.touches[0]; if (!p) return;
    tmx = p.clientX; tmy = p.clientY;
    tnx = (p.clientX / innerWidth) * 2 - 1;
    tny = -((p.clientY / innerHeight) * 2 - 1);
    mouseAct = 1; touching = true; lastTouch = performance.now();
  };
  const touchOff = () => { touching = false; lastTouch = performance.now(); };
  window.addEventListener('touchstart', touchAt, { passive: true });
  window.addEventListener('touchmove', touchAt, { passive: true });
  window.addEventListener('touchend', touchOff, { passive: true });
  window.addEventListener('touchcancel', touchOff, { passive: true });
  // Inclinar o celular também gira o cubo (no iPhone, pede permissão no primeiro toque)
  const onTilt = (e) => {
    if (e.gamma == null) return;
    hasTilt = true;
    tiltX = clamp(e.gamma / 30, -1, 1);
    tiltY = clamp((e.beta - 45) / 30, -1, 1);
  };
  if (!finePointer && 'DeviceOrientationEvent' in window) {
    const D = window.DeviceOrientationEvent;
    if (typeof D.requestPermission === 'function') {
      window.addEventListener('touchend', function ask() {
        window.removeEventListener('touchend', ask);
        D.requestPermission().then((r) => { if (r === 'granted') window.addEventListener('deviceorientation', onTilt); }).catch(() => {});
      });
    } else window.addEventListener('deviceorientation', onTilt);
  }
  // Sem dedo na tela: um "cursor fantasma" passeia pelo título para a tipografia continuar viva
  function ghost(now) {
    if (finePointer || touching || now - lastTouch < 1800 || !h1) return;
    const t = now / 1000, top = h1Box.top - scrollY;
    tmx = h1Box.left + h1Box.w * (0.5 + 0.48 * Math.sin(t * 0.7));
    tmy = top + h1Box.h * (0.5 + 0.42 * Math.sin(t * 1.1 + 1));
    if (hasTilt) { tnx = tiltX; tny = -tiltY; }
    else { tnx = Math.sin(t * 0.35) * 0.6; tny = Math.cos(t * 0.27) * 0.35; }
  }
  // persegue o alvo: rápido com mouse, mais macio com dedo/fantasma (sem saltos)
  function chase() {
    if (touching) mouseAct = 1;
    if (mx < -9000) { mx = tmx; my = tmy; }
    const k = finePointer ? 0.35 : 0.14;
    mx = lerp(mx, tmx, k); my = lerp(my, tmy, k);
    nx = lerp(nx, tnx, k * 0.6); ny = lerp(ny, tny, k * 0.6);
  }

  // posições das letras medidas uma vez (relativas ao título), sem ler layout a cada quadro
  let h1Box = { left: 0, top: 0, w: 0, h: 0 };
  function measureChars() {
    if (!h1) return;
    const r = h1.getBoundingClientRect();
    h1Box = { left: r.left, top: r.top + scrollY, w: r.width, h: r.height };
    for (const c of heroChars) {
      // soma offsets até o documento: posição de layout, ignorando o transform da entrada
      let x = c.el.offsetWidth / 2, y = c.el.offsetHeight / 2;
      for (let n = c.el; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      c.px = x; c.py = y;
    }
  }

  const SIG = finePointer ? 150 : 46, AMP = finePointer ? 520 : 420;
  function kineticTick() {
    if (!heroChars.length || scrollY > innerHeight * 1.2) return;
    for (const c of heroChars) {
      const dx = c.px - mx;
      const dy = c.py - scrollY - my;
      const k = Math.exp(-(dx * dx + dy * dy) / (2 * SIG * SIG));
      c.tw = 340 + AMP * k;
      c.ts = 100 - 100 * k;
      c.w = lerp(c.w, c.tw, 0.14);
      c.s = lerp(c.s, c.ts, 0.14);
      if (Math.abs(c.w - (c.lw || 0)) < 1.5 && Math.abs(c.s - (c.ls || 0)) < 1.5) continue;
      c.lw = c.w; c.ls = c.s;
      c.el.style.fontVariationSettings = `"wght" ${c.w.toFixed(0)}, "SOFT" ${c.s.toFixed(0)}`;
    }
  }

  // Títulos dos capítulos: letra por letra, girando para o lugar
  home.querySelectorAll('[data-chars]').forEach((el) => {
    if (!SplitText) return;
    SplitText.create(el, {
      type: 'words,chars',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.chars, {
          yPercent: 120, rotate: () => gsap.utils.random(-14, 14), opacity: 0,
          duration: 1, ease: 'expo.out', stagger: 0.016,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      },
    });
  });

  // Faixas gigantes do capítulo "ruído": andam em sentidos opostos com a rolagem
  home.querySelectorAll('.ticker-row').forEach((row) => {
    const dir = Number(row.dataset.dir || 1);
    gsap.fromTo(row, { xPercent: dir > 0 ? -38 : 0 }, {
      xPercent: dir > 0 ? 0 : -38, ease: 'none',
      scrollTrigger: { trigger: row.closest('.chapter'), start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Cursor próprio (só com mouse)
  const cursor = home.querySelector('.cursor');
  let cx = innerWidth / 2, cy = innerHeight / 2;
  if (cursor && finePointer) {
    root.classList.add('has-cursor');
    d.addEventListener('pointerover', (e) => cursor.classList.toggle('is-link', !!e.target.closest('a,button,summary,.btn')));
  } else if (cursor) cursor.remove();

  // Botões magnéticos
  if (finePointer) {
    home.querySelectorAll('.btn').forEach((b) => {
      const qx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' });
      const qy = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * 0.25);
        qy((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  // ======================================================================
  //  PARTÍCULAS — formas (todas cabem em ~[-1.7, 1.7])
  // ======================================================================
  const N = mobile ? 6500 : 14000;
  let seed = 7;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const C = {
    ink: hex('#18202c'), navy: hex('#24427e'), deep: hex('#17284a'), wine: hex('#8f2b2f'), gray: hex('#7d838d'),
    soft: hex('#9aa0a8'), paper: hex('#fbf7f0'), bronze: hex('#9c6a3e'), silver: hex('#8f959e'), gold: hex('#b08a32'),
  };
  const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
  const rotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
  const iso = (p, ay = -Math.PI / 4, ax = 0.6155) => rotX(rotY(p, ay), ax);

  function make(fn) {
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const [p, c] = fn(i);
      pos.set(p, i * 3); col.set(c, i * 3);
    }
    return { pos, col };
  }

  const forms = {};

  // Cubo isométrico da marca: topo azul, esquerda cinza, direita vinho, rede clara por cima
  forms.cube = make(() => {
    const h = 1.15, r = rnd();
    if (r < 0.74) {
      const f = Math.floor(rnd() * 3), u = (rnd() * 2 - 1) * h, v = (rnd() * 2 - 1) * h;
      const p = f === 0 ? [u, h, v] : f === 1 ? [h, u, v] : [u, v, h];
      return [iso(p), f === 0 ? C.navy : f === 1 ? C.wine : C.gray];
    }
    if (r < 0.86) {
      // arestas visíveis
      const e = Math.floor(rnd() * 9), t = (rnd() * 2 - 1) * h;
      const E = [[t, h, h], [h, h, t], [h, t, h], [t, h, -h], [-h, h, t], [h, t, -h], [h, -h, t], [t, -h, h], [-h, t, h]][e];
      return [iso(E), C.ink];
    }
    // rede: centros das faces ligados ao canto da frente, com nós
    const centers = [[0, h, 0], [h, 0, 0], [0, 0, h]];
    const corner = [h, h, h];
    const a = centers[Math.floor(rnd() * 3)];
    if (rnd() < 0.45) {
      const j = 0.05;
      return [iso([a[0] + gauss() * j, a[1] + gauss() * j, a[2] + gauss() * j]), C.paper];
    }
    const b = rnd() < 0.5 ? corner : centers[Math.floor(rnd() * 3)];
    const t = rnd();
    return [iso([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]), C.paper];
  });

  // Ruído: aglomerados soltos, dado sem forma
  const clusters = Array.from({ length: 14 }, () => [(rnd() * 2 - 1) * 4.4, (rnd() * 2 - 1) * 2.5, (rnd() * 2 - 1) * 2]);
  forms.chaos = make(() => {
    const r = rnd();
    let p;
    if (r < 0.62) { const c = clusters[Math.floor(rnd() * clusters.length)]; p = [c[0] + gauss() * 0.42, c[1] + gauss() * 0.42, c[2] + gauss() * 0.42]; }
    else p = [(rnd() * 2 - 1) * 5.2, (rnd() * 2 - 1) * 3, (rnd() * 2 - 1) * 2.5];
    const k = rnd();
    return [p, k < 0.7 ? C.gray : k < 0.9 ? C.navy : C.wine];
  });

  // Camadas bronze → prata → ouro (Lakehouse), com dados "pingando" entre elas
  forms.layers = make(() => {
    const r = rnd(), s = 1.45;
    if (r < 0.9) {
      const L = Math.floor(rnd() * 3);
      const g = 34, gx = Math.floor(rnd() * g), gz = Math.floor(rnd() * g);
      const p = [(gx / (g - 1) * 2 - 1) * s + gauss() * 0.01, 1.05 - L * 1.05 + gauss() * 0.012, (gz / (g - 1) * 2 - 1) * s + gauss() * 0.01];
      return [iso(p, -Math.PI / 4, 0.42), [C.gold, C.silver, C.bronze][L]];
    }
    const p = [(rnd() * 2 - 1) * s, -1.05 + rnd() * 2.1, (rnd() * 2 - 1) * s];
    return [iso(p, -Math.PI / 4, 0.42), C.soft];
  });

  // Barras de um painel (Power BI), em perspectiva
  const BX = 7, BZ = 5, bw = 0.15, sp = 0.44;
  const heights = [];
  for (let i = 0; i < BX; i++) for (let j = 0; j < BZ; j++) heights.push(0.35 + 1.85 * (0.5 + 0.5 * Math.sin(i * 0.95 + j * 0.7 + 0.6)) * (0.45 + 0.55 * rnd()));
  forms.bars = make(() => {
    const r = rnd();
    if (r < 0.12) {
      const p = [(rnd() * 2 - 1) * 1.65, -1.15, (rnd() * 2 - 1) * 1.15];
      return [iso(p, -0.62, 0.42), C.soft];
    }
    const b = Math.floor(rnd() * heights.length), i = Math.floor(b / BZ), j = b % BZ, hh = heights[b];
    const cxp = (i - (BX - 1) / 2) * sp, czp = (j - (BZ - 1) / 2) * sp;
    const f = rnd(), y = -1.15 + rnd() * hh;
    let p;
    if (f < 0.25) p = [cxp + (rnd() * 2 - 1) * bw, -1.15 + hh, czp + (rnd() * 2 - 1) * bw];
    else if (f < 0.5) p = [cxp + bw, y, czp + (rnd() * 2 - 1) * bw];
    else if (f < 0.75) p = [cxp + (rnd() * 2 - 1) * bw, y, czp + bw];
    else p = [cxp - bw, y, czp + (rnd() * 2 - 1) * bw];
    const top = hh > 1.55;
    return [iso(p, -0.62, 0.42), top ? C.wine : (f < 0.25 ? C.navy : C.deep)];
  });

  // Rede neural (IA): nós vinho, conexões em azul
  const layersN = [4, 7, 7, 3];
  const nodes = layersN.map((n, l) => Array.from({ length: n }, (_, k) => [-1.8 + l * 1.2, (k - (n - 1) / 2) * (2.6 / Math.max(n - 1, 1)) * (n === 1 ? 0 : 1), (rnd() * 2 - 1) * 0.4]));
  forms.network = make(() => {
    if (rnd() < 0.42) {
      const L = Math.floor(rnd() * nodes.length), n = nodes[L][Math.floor(rnd() * nodes[L].length)];
      return [rotY([n[0] + gauss() * 0.055, n[1] + gauss() * 0.055, n[2] + gauss() * 0.055], -0.35), C.wine];
    }
    const L = Math.floor(rnd() * 3), a = nodes[L][Math.floor(rnd() * nodes[L].length)], b = nodes[L + 1][Math.floor(rnd() * nodes[L + 1].length)], t = rnd();
    return [rotY([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], -0.35), rnd() < 0.5 ? C.navy : C.gray];
  });

  // Galáxia (atrás dos cases)
  forms.ring = make(() => {
    const arm = Math.floor(rnd() * 3), rr = 0.5 + Math.pow(rnd(), 0.8) * 3.4;
    const a = rr * 1.25 + (arm * 2 * Math.PI) / 3 + gauss() * 0.22;
    const p = rotX([Math.cos(a) * rr, gauss() * 0.06 * (4 - rr * 0.6), Math.sin(a) * rr], 1.15);
    const k = rnd();
    return [p, k < 0.6 ? C.gray : k < 0.85 ? C.navy : C.wine];
  });

  // Poeira: campo largo e calmo
  forms.dust = make(() => [[(rnd() * 2 - 1) * 5.5, (rnd() * 2 - 1) * 3.2, (rnd() * 2 - 1) * 3], rnd() < 0.85 ? C.soft : C.wine]);

  // Número e rosto dependem de fonte e foto: começam como poeira e são trocados ao carregar
  forms.number = forms.dust;
  forms.portrait = forms.dust;

  async function buildNumber() {
    try { await d.fonts.load('500 300px Fraunces'); } catch (e) { /* segue com a fonte de reserva */ }
    const cv = d.createElement('canvas'); cv.width = 1100; cv.height = 380;
    const x = cv.getContext('2d');
    x.fillStyle = '#000'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '500 300px Fraunces, Georgia, serif';
    x.fillText('1,5 bi', 550, 200);
    const data = x.getImageData(0, 0, cv.width, cv.height).data;
    const pts = [];
    for (let yy = 0; yy < cv.height; yy += 2) for (let xx = 0; xx < cv.width; xx += 2) if (data[(yy * cv.width + xx) * 4 + 3] > 128) pts.push(xx, yy);
    if (!pts.length) return;
    const W = mobile ? 3.3 : 4.6, sc = W / cv.width;
    forms.number = make(() => {
      const k = Math.floor(rnd() * (pts.length / 2)) * 2;
      return [[(pts[k] - 550) * sc + gauss() * 0.008, -(pts[k + 1] - 200) * sc + gauss() * 0.008, gauss() * 0.06], pts[k] > 760 ? C.wine : C.deep];
    });
  }

  async function buildPortrait() {
    const img = new Image();
    img.src = '/assets/img/andre-machado-consultor-dados.jpg';
    try { await img.decode(); } catch (e) { return; }
    const w = 150, h = 180;
    const cv = d.createElement('canvas'); cv.width = w; cv.height = h;
    const x = cv.getContext('2d');
    x.drawImage(img, 0, 0, w, h);
    const px = x.getImageData(0, 0, w, h).data;
    const H = 3.3, sc = H / h;
    forms.portrait = make(() => {
      for (let t = 0; t < 40; t++) {
        const xx = Math.floor(rnd() * w), yy = Math.floor(rnd() * h), o = (yy * w + xx) * 4;
        const r = px[o] / 255, g = px[o + 1] / 255, b = px[o + 2] / 255;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        // fundo de estúdio é um cinza uniforme: fica só quem se afasta dele
        const fg = Math.abs(lum - 0.44) > 0.085;
        const o2 = (yy * w + Math.min(w - 1, xx + 1)) * 4, o3 = (Math.min(h - 1, yy + 1) * w + xx) * 4;
        const edge = (Math.abs(px[o] - px[o2]) + Math.abs(px[o] - px[o3])) / 255;
        const accept = fg ? Math.min(1, 0.22 + 0.6 * (1 - lum) + edge * 2.2) : 0.012;
        if (rnd() < accept || t === 39) {
          return [[(xx - w / 2) * sc + gauss() * 0.006, -(yy - h / 2) * sc + gauss() * 0.006, (1 - lum) * 0.35], [r * 0.82, g * 0.82, b * 0.82]];
        }
      }
      return [[0, 0, 0], C.ink];
    });
  }

  // ======================================================================
  //  WEBGL
  // ======================================================================
  const canvas = home.querySelector('#gl');
  const gl = canvas && canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) { if (preloader) preloader.remove(); introHero(); return; }
  root.classList.add('has-gl');

  const VS = `
    attribute vec3 aA; attribute vec3 aB; attribute vec3 cA; attribute vec3 cB; attribute float aR;
    uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel;
    uniform float uMix; uniform float uTime; uniform float uSize; uniform float uPx;
    uniform vec2 uMouse; uniform float uMouseK;
    varying vec3 vC; varying float vA;
    void main(){
      float m = smoothstep(aR * 0.35, 0.65 + aR * 0.35, uMix);
      float tr = 4.0 * m * (1.0 - m);
      vec3 p = mix(aA, aB, m);
      float t = uTime;
      p += vec3(sin(t * 0.7 + aR * 31.0), cos(t * 0.53 + aR * 17.0), sin(t * 0.61 + aR * 11.0)) * (0.012 + 0.75 * tr * (0.4 + aR));
      vec4 w = uModel * vec4(p, 1.0);
      vec2 dm = w.xy - uMouse;
      float dist = length(dm);
      w.xy += (dm / max(dist, 0.001)) * uMouseK * exp(-dist * dist * 3.2) * 0.55;
      vec4 mv = uView * w;
      gl_Position = uProj * mv;
      gl_PointSize = uSize * uPx * (0.55 + aR * 0.9) / -mv.z;
      vC = mix(cA, cB, m);
      vA = 0.92;
    }`;
  const FS = `
    precision mediump float;
    varying vec3 vC; varying float vA;
    void main(){
      vec2 q = gl_PointCoord - 0.5;
      float r = length(q);
      if (r > 0.5) discard;
      gl_FragColor = vec4(vC, vA * smoothstep(0.5, 0.32, r));
    }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { root.classList.remove('has-gl'); if (preloader) preloader.remove(); introHero(); return; }
  gl.useProgram(prog);

  const buf = (name, size, data, usage) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  const rArr = new Float32Array(N); for (let i = 0; i < N; i++) rArr[i] = rnd();
  const bA = buf('aA', 3, forms.cube.pos, gl.DYNAMIC_DRAW);
  const bB = buf('aB', 3, forms.cube.pos, gl.DYNAMIC_DRAW);
  const bcA = buf('cA', 3, forms.cube.col, gl.DYNAMIC_DRAW);
  const bcB = buf('cB', 3, forms.cube.col, gl.DYNAMIC_DRAW);
  buf('aR', 1, rArr, gl.STATIC_DRAW);
  const U = {};
  ['uProj', 'uView', 'uModel', 'uMix', 'uTime', 'uSize', 'uPx', 'uMouse', 'uMouseK'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.DEPTH_TEST);

  const upload = (b, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); };

  // Matrizes (coluna-maior, como o WebGL espera)
  const FOV = (35 * Math.PI) / 180, CAMZ = 9;
  const persp = (aspect) => { const f = 1 / Math.tan(FOV / 2), nr = 0.1, fr = 100; return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, (2 * fr * nr) / (nr - fr), 0]); };
  const model = (tx, ty, ry, rx, s) => {
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    // R = Rx * Ry, depois escala e translada
    return new Float32Array([
      cy * s, sx * sy * s, -cx * sy * s, 0,
      0, cx * s, sx * s, 0,
      sy * s, -sx * cy * s, cx * cy * s, 0,
      tx, ty, 0, 1,
    ]);
  };
  const view = (yaw, pitch) => {
    // câmera em órbita leve ao redor da origem
    const m = model(0, 0, yaw, pitch, 1);
    m[14] = -CAMZ;
    return m;
  };

  let W = 0, H = 0, dpr = 1, halfH = CAMZ * Math.tan(FOV / 2), halfW = halfH;
  function resize(e) {
    if (e && mobile && innerWidth === W && Math.abs(innerHeight - H) < 160) return; // só a barra do navegador
    dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    halfW = halfH * (W / H);
    gl.uniformMatrix4fv(U.uProj, false, persp(W / H));
    gl.uniform1f(U.uPx, canvas.height / (2 * Math.tan(FOV / 2)));
    gl.uniform1f(U.uSize, mobile ? 0.03 : 0.024);
    measure();
    measureChars();
  }

  // ======================================================================
  //  ROTEIRO: capítulos → forma, lado da tela e intensidade
  // ======================================================================
  const chapters = [...home.querySelectorAll('[data-form]')];
  const railItems = [...home.querySelectorAll('.rail li')];
  let anchors = [], T = 1, heroFit = null;
  function measure() {
    T = innerHeight * 0.75;
    anchors = chapters.map((c) => c.getBoundingClientRect().top + scrollY - innerHeight * 0.6);
    // celular: o cubo do início ocupa só o espaço livre entre o cabeçalho e o texto
    heroFit = null;
    const hero = home.querySelector('.c-hero'), first = hero && hero.querySelector('.chapter-copy');
    const head = document.querySelector('.site-header, header');
    if (mobile && first) {
      const top = (head ? head.getBoundingClientRect().bottom : 70) + scrollY + 10;
      const bottom = first.getBoundingClientRect().top + scrollY - 18;
      const avail = Math.max(60, bottom - top);
      const worldH = (avail / innerHeight) * 2 * halfH;
      heroFit = {
        y: -(((top + bottom) / 2) / innerHeight * 2 - 1) * halfH,
        s: Math.min(Math.min(1, (halfW * 0.92) / 1.75) * 0.6, worldH / 4.4),
      };
    }
  }
  const sideX = (c) => {
    const s = c.dataset.side || 'center';
    if (mobile) return 0;
    return s === 'right' ? halfW * 0.46 : s === 'left' ? -halfW * 0.46 : 0;
  };
  const sideY = (c) => {
    if (c.dataset.anchor) {
      const a = c.querySelector(c.dataset.anchor);
      if (a) { const r = a.getBoundingClientRect(); return -((r.top + r.height / 2) / innerHeight * 2 - 1) * halfH; }
    }
    if (heroFit && c.classList.contains('c-hero')) return heroFit.y;
    return mobile && (c.dataset.side || 'center') !== 'center' ? halfH * 0.3 : 0;
  };
  const dimOf = (c) => (c.dataset.dim !== undefined ? Number(c.dataset.dim) : 1);
  const scaleOf = (c) => {
    const f = c.dataset.form;
    const base = mobile ? Math.min(1, (halfW * 0.92) / 1.75) : 1;
    if (heroFit && c.classList.contains('c-hero')) return heroFit.s;
    if (mobile && c.dataset.form === 'portrait') return base * 1.15;
    if (mobile && c.dataset.side !== 'center') return base * 0.82;
    return f === 'chaos' || f === 'dust' || f === 'ring' ? 1 : base;
  };

  let pair = [-1, -1];
  function state(y) {
    let i = 0;
    for (let k = 1; k < chapters.length; k++) if (y >= anchors[k]) i = k;
    if (i === 0) return { from: 0, to: 0, mix: 0, active: 0 };
    const m = clamp((y - anchors[i]) / T, 0, 1);
    return { from: i - 1, to: i, mix: m, active: m > 0.5 ? i : i - 1 };
  }
  function setPair(a, b) {
    if (pair[0] === a && pair[1] === b) return;
    pair = [a, b];
    const A = forms[chapters[a].dataset.form], B = forms[chapters[b].dataset.form];
    upload(bA, A.pos); upload(bcA, A.col); upload(bB, B.pos); upload(bcB, B.col);
  }
  const refreshPair = () => { const p = pair; pair = [-1, -1]; if (p[0] >= 0) setPair(p[0], p[1]); };

  // ======================================================================
  //  LOOP
  // ======================================================================
  let gx = 0, gy = 0, gs = 1, op = 1, mk = 0, ry = 0, rx = 0, lastActive = -1, t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    ghost(now);
    chase();
    kineticTick();
    if (cursor && finePointer) {
      cx = lerp(cx, mx, 0.22); cy = lerp(cy, my, 0.22);
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    }

    const y = scrollY;
    const st = state(y);
    const A = chapters[st.from], B = chapters[st.to];
    const e = st.mix * st.mix * (3 - 2 * st.mix);
    gx = lerp(gx, lerp(sideX(A), sideX(B), e), 0.08);
    gy = lerp(gy, lerp(sideY(A), sideY(B), e), A.dataset.anchor || B.dataset.anchor ? 0.35 : 0.08);
    gs = lerp(gs, lerp(scaleOf(A), scaleOf(B), e), 0.08);
    op = lerp(op, lerp(dimOf(A), dimOf(B), e), 0.12);
    canvas.style.opacity = op.toFixed(3);

    if (st.active !== lastActive) {
      lastActive = st.active;
      railItems.forEach((li, i) => li.classList.toggle('on', i === Math.min(st.active, railItems.length - 1)));
    }
    if (op < 0.02 || d.hidden) return;

    setPair(st.from, st.to);
    mouseAct *= 0.985;
    mk = lerp(mk, mouseAct, 0.06);
    // o cubo do início acompanha o cursor; as outras formas respiram devagar
    const follow = st.from === 0 && st.to === 0 ? 1 : 0.35;
    ry = lerp(ry, nx * 0.55 * follow + Math.sin(t * 0.18) * 0.12, 0.05);
    rx = lerp(rx, -ny * 0.3 * follow + Math.cos(t * 0.15) * 0.05, 0.05);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(U.uModel, false, model(gx, gy, ry, rx, gs));
    gl.uniformMatrix4fv(U.uView, false, view(Math.sin(y * 0.00025) * 0.18, 0));
    gl.uniform1f(U.uMix, st.mix);
    gl.uniform1f(U.uTime, t);
    gl.uniform2f(U.uMouse, nx * halfW, ny * halfH);
    gl.uniform1f(U.uMouseK, mk);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  // ======================================================================
  //  ABERTURA
  // ======================================================================
  function introHero() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (heroChars.length) tl.to(heroChars.map((c) => c.el), { yPercent: 0, rotate: 0, opacity: 1, duration: 1.3, stagger: 0.035 }, 0);
    tl.to(home.querySelectorAll('.c-hero [data-rise]'), { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 0.45);
    tl.from(canvas, { scale: 1.25, duration: 2.2 }, 0);
    tl.call(measureChars, null, 1.8);
    tl.from('.gl-hint, .scroll-cue', { opacity: 0, duration: 1 }, 1.2);
  }

  resize();
  window.addEventListener('resize', resize);
  ScrollTrigger.addEventListener('refresh', () => { measure(); measureChars(); });
  setPair(0, 0);
  requestAnimationFrame(frame);

  // Preloader: conta enquanto a fonte e a foto viram pontos (no máximo ~2 s)
  const count = preloader && preloader.querySelector('.preloader-count');
  const prog2 = { v: 0 };
  const counter = gsap.to(prog2, { v: 92, duration: 1.6, ease: 'power2.out', onUpdate: () => { if (count) count.textContent = Math.round(prog2.v); } });
  const ready = Promise.race([Promise.all([buildNumber(), buildPortrait()]), new Promise((r) => setTimeout(r, 2600))]);
  ready.then(() => {
    refreshPair();
    counter.kill();
    gsap.to(prog2, {
      v: 100, duration: 0.35, ease: 'power1.out',
      onUpdate: () => { if (count) count.textContent = Math.round(prog2.v); },
      onComplete: () => {
        if (!preloader) { introHero(); return; }
        gsap.to(preloader, { yPercent: -100, duration: 1.1, ease: 'expo.inOut', onComplete: () => preloader.remove() });
        gsap.delayedCall(0.35, introHero);
      },
    });
    measure();
  });
})();
