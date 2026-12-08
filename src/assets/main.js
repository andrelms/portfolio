// André Machado Consultoria — comportamento e movimento.
// O site funciona 100% sem este arquivo. Com GSAP + Lenis disponíveis e sem
// "reduzir movimento" no sistema, a Home vira um "vídeo rolando" (Carta Secreta).
(() => {
  const d = document;
  const root = d.documentElement;
  root.classList.add('js');

  // ---------- Básico (sempre) ----------
  const header = d.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = d.querySelector('.menu-toggle');
  const menu = d.getElementById('menu');
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.classList.toggle('open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
    d.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
  }

  // Formulário de contato → WhatsApp (sem backend)
  const form = d.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const f = new FormData(form);
      const lines = [
        'Olá, André! Vim pelo site.',
        `*Nome:* ${f.get('nome')}`,
        f.get('empresa') ? `*Empresa:* ${f.get('empresa')}` : '',
        `*E-mail:* ${f.get('email')}`,
        `*Interesse:* ${f.get('assunto')}`,
        '',
        String(f.get('mensagem') || ''),
      ].filter((l, i, a) => l !== '' || a[i - 1] !== '');
      const url = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
      if (window.dataLayer) window.dataLayer.push({ event: 'generate_lead', method: 'whatsapp_form' });
    });
  }

  // Evento de conversão em cliques de contato (se houver GA4/GTM)
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="https://wa.me"],a[href^="mailto:"],a[href^="tel:"]');
    if (a && window.dataLayer) {
      window.dataLayer.push({ event: 'contact_click', method: a.href.split(':')[0].replace('https', 'whatsapp') });
    }
  });

  // Botão de som nos vídeos
  d.querySelectorAll('.video-mute-btn').forEach((btn) => {
    const stage = btn.closest('.page-hero-stage, .salto-frame');
    const vid = stage && stage.querySelector('video');
    if (!vid) return;
    const sync = () => {
      const on = !vid.muted;
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Desativar áudio do vídeo' : 'Ativar áudio do vídeo');
      const label = btn.querySelector('span');
      if (label) label.textContent = on ? 'Mutar' : 'Ativar som';
      const x = btn.querySelector('.mute-x');
      const w = btn.querySelector('.sound-waves');
      if (x) x.style.display = on ? 'none' : '';
      if (w) w.style.display = on ? '' : 'none';
    };
    btn.addEventListener('click', () => {
      vid.muted = !vid.muted;
      if (!vid.muted) vid.play().catch(() => {});
      sync();
    });
    sync();
  });

  // Vídeos em loop só tocam quando estão na tela (economia de bateria e dados)
  if ('IntersectionObserver' in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) { if (v.paused && v.muted) v.play().catch(() => {}); }
        else if (!v.paused && v.muted) v.pause();
      });
    }, { rootMargin: '120px 0px' });
    d.querySelectorAll('video[autoplay]').forEach((v) => vio.observe(v));
  }

  // ---------- Movimento ----------
  const { gsap, ScrollTrigger, SplitText, Lenis } = window;
  const wantsMotion = root.classList.contains('motion');
  if (!wantsMotion || !gsap || !ScrollTrigger) {
    root.classList.remove('motion');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);

  // Rolagem suave (Lenis) sincronizada com o ScrollTrigger
  let lenis = null;
  if (Lenis) {
    lenis = new Lenis({ lerp: 0.11, anchors: { offset: -80 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ({ direction, scroll }) => {
      if (header) header.classList.toggle('hide', direction === 1 && scroll > 480);
    });
  }

  const EASE_IN = 'power3.out';
  const isHome = !!d.querySelector('.home');

  // Títulos revelados linha por linha, de dentro de uma máscara
  const splitTitle = (el, vars = {}) => {
    if (!SplitText) { gsap.set(el, { visibility: 'visible' }); return; }
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, { yPercent: 112, duration: 1.15, ease: 'expo.out', stagger: 0.09, ...vars });
      },
    });
  };

  // Título do topo das páginas internas
  d.querySelectorAll('.page-hero h1').forEach((h) => {
    h.setAttribute('data-split', '');
    splitTitle(h, { delay: 0.1 });
  });
  d.querySelectorAll('.page-hero .lead, .page-hero .cta-row, .page-hero .eyebrow').forEach((el) => el.setAttribute('data-rise', ''));

  // Hero da Home: o retrato abre de uma faixa fina, o título sobe por linha
  const hero = d.querySelector('.h-hero');
  if (hero) {
    const frame = hero.querySelector('.h-hero-frame');
    const rises = hero.querySelectorAll('[data-rise]');
    const tl = gsap.timeline({ delay: 0.15, defaults: { ease: EASE_IN } });
    tl.to(frame, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.5, ease: 'expo.inOut' }, 0);
    tl.fromTo(frame.querySelector('video'), { scale: 1.25 }, { scale: 1, duration: 1.9, ease: 'expo.out' }, 0.2);
    tl.add(() => splitTitle(hero.querySelector('h1')), 0.25);
    tl.to(rises, { opacity: 1, y: 0, duration: 1, stagger: 0.09 }, 0.6);
    // Saída: o retrato encolhe e sobe enquanto a cena vai embora
    gsap.to(hero.querySelector('.h-hero-media'), {
      yPercent: -10, scale: 0.92, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Demais títulos: revelação ao entrar na tela
  d.querySelectorAll('[data-split]').forEach((el) => {
    if (el.closest('.h-hero') || el.closest('.page-hero')) return;
    splitTitle(el, { scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  });

  // Entradas: sobe 48px com fade, em sequência
  const topRises = d.querySelectorAll('.page-hero [data-rise]');
  if (topRises.length) gsap.to(topRises, { opacity: 1, y: 0, duration: 1, ease: EASE_IN, stagger: 0.09, delay: 0.35 });
  const risers = [...d.querySelectorAll('[data-rise], .reveal')].filter((el) => !el.closest('.h-hero') && !el.closest('.c-hero') && !el.closest('.page-hero'));
  ScrollTrigger.batch(risers, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: EASE_IN, stagger: 0.09, overwrite: true }),
  });

  // ---------- Sequência de frames num canvas ----------
  function frameSequence(canvas) {
    const count = Number(canvas.dataset.count);
    // celular em pé: usa a versão 9:16 do vídeo (quando existe), sem cortar o rosto
    const portrait = !!canvas.dataset.framesPortrait && matchMedia('(orientation: portrait) and (max-width: 920px)').matches;
    const base = portrait ? canvas.dataset.framesPortrait : canvas.dataset.frames;
    const fit = canvas.dataset.fit || 'cover';
    const pin = canvas.closest('[data-seq]');
    const ctx = canvas.getContext('2d');
    const imgs = new Array(count);
    const ok = new Array(count).fill(false);
    let current = 0;
    let started = false;

    const src = (i) => `${base}${String(i + 1).padStart(3, '0')}.webp`;
    const load = (i) => new Promise((res) => {
      if (imgs[i]) return res();
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { ok[i] = true; res(); if (i === current || !pin.classList.contains('seq-ready')) draw(current); };
      im.onerror = res;
      im.src = src(i);
      imgs[i] = im;
    });
    const start = async () => {
      if (started) return;
      started = true;
      await load(0);
      pin.classList.add('seq-ready');
      draw(current);
      // primeiro um a cada 4 (cobre a rolagem rápida), depois o resto
      const order = [];
      for (let i = 0; i < count; i += 4) order.push(i);
      for (let i = 0; i < count; i++) if (i % 4) order.push(i);
      for (let k = 0; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(load));
    };

    function size() {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      draw(current);
    }

    function nearest(i) {
      if (ok[i]) return i;
      for (let k = 1; k < count; k++) {
        if (i - k >= 0 && ok[i - k]) return i - k;
        if (i + k < count && ok[i + k]) return i + k;
      }
      return -1;
    }

    function draw(f) {
      current = Math.max(0, Math.min(count - 1, Math.round(f)));
      const i = nearest(current);
      if (i < 0) return;
      const im = imgs[i];
      const W = canvas.width;
      const H = canvas.height;
      const iw = im.naturalWidth;
      const ih = im.naturalHeight;
      let dw, dh, x, y;
      ctx.clearRect(0, 0, W, H);
      if (fit === 'turn' && portrait) {
        // 9:16 em tela cheia; leve zoom recorta a marca do gerador
        const s = Math.max(W / iw, H / ih) * 1.06;
        dw = iw * s; dh = ih * s;
        x = (W - dw) / 2; y = (H - dh) * 0.25;
      } else if (fit === 'turn') {
        const zoom = 1.07; // recorta a marca do gerador no canto do vídeo
        if (W > H * 0.95) {
          // desktop: altura cheia, André ancorado à direita, texto à esquerda
          dh = H * zoom; dw = dh * (iw / ih);
          x = dw <= W ? W - dw : (W - dw) * 0.32;
          y = 0;
        } else {
          // celular: quadro no topo, centrado no rosto
          const R = H * 0.64;
          const s = Math.max(W / iw, R / ih) * zoom;
          dw = iw * s; dh = ih * s;
          x = (W - dw) / 2; y = (R - dh) * 0.3;
        }
      } else {
        const s = Math.max(W / iw, H / ih);
        dw = iw * s; dh = ih * s;
        x = (W - dw) / 2; y = (H - dh) / 2;
      }
      ctx.drawImage(im, x, y, dw, dh);
    }

    new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) { start(); obs.disconnect(); }
    }, { rootMargin: '200% 0px' }).observe(pin);
    window.addEventListener('resize', size);
    size();
    return { draw, count };
  }

  const mm = gsap.matchMedia();

  // Cena 2 — Queda livre: o salto é tocado pela rolagem
  const fall = d.querySelector('[data-seq="fall"]');
  if (fall) {
    const seq = frameSequence(fall.querySelector('canvas'));
    const items = fall.querySelectorAll('[data-fall]');
    gsap.set(items, { autoAlpha: 0, y: 30 });
    mm.add({ desk: '(min-width: 921px)', mob: '(max-width: 920px)' }, (c) => {
      const o = { f: 0 };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: fall, start: 'top top', end: c.conditions.desk ? '+=190%' : '+=130%', pin: true, scrub: 0.6, anticipatePin: 1 },
      });
      tl.to(o, { f: seq.count - 1, duration: 1, onUpdate: () => seq.draw(o.f) }, 0);
      items.forEach((el) => tl.to(el, { autoAlpha: 1, y: 0, duration: 0.07, ease: 'power2.out' }, Number(el.dataset.fall)));
      tl.to({}, { duration: 0.08 });
    });
  }

  // Cena 5 — Cases andam para o lado (desktop)
  const cases = d.querySelector('.hcases');
  if (cases) {
    mm.add('(min-width: 921px)', () => {
      const vp = cases.querySelector('.hcases-viewport');
      const track = cases.querySelector('.hcases-track');
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: vp, start: 'center center', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
    });
  }

  // Cena 6 — Método: cada etapa acende, o fio vinho cresce
  const track = d.querySelector('.method-track');
  if (track) {
    gsap.to(track.querySelector('.method-progress'), {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: track, start: 'top 60%', end: 'bottom 60%', scrub: true },
    });
    track.querySelectorAll('.method-step').forEach((st) => {
      ScrollTrigger.create({ trigger: st, start: 'top 62%', end: 'bottom 38%', toggleClass: 'is-on' });
    });
  }

  // Cena 7 — retrato assenta de 1.18x para 1x
  d.querySelectorAll('[data-zoom] img').forEach((img) => {
    gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'center center', scrub: true } });
  });

  // Contadores das provas
  const fmt = (v, dec) => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  d.querySelectorAll('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count);
    const dec = Number(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    const o = { v: 0 };
    el.textContent = pre + fmt(0, dec) + suf;
    gsap.to(o, {
      v: to, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => { el.textContent = pre + fmt(o.v, dec) + suf; },
    });
  });

  // Cena 9 — PROTAGONISTA: o André gira 360° e termina olhando para você
  const turn = d.querySelector('[data-seq="turn"]');
  if (turn) {
    const seq = frameSequence(turn.querySelector('canvas'));
    const lines = turn.querySelectorAll('[data-turn]');
    const cta = turn.querySelector('.turn-cta');
    mm.add({ desk: '(min-width: 921px)', mob: '(max-width: 920px)' }, (c) => {
      const o = { f: 0 };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: turn, start: 'top top', end: c.conditions.desk ? '+=320%' : '+=220%', pin: true, scrub: 0.7, anticipatePin: 1 },
      });
      tl.to(o, { f: seq.count - 1, duration: 0.84, ease: 'power1.inOut', onUpdate: () => seq.draw(o.f) }, 0);
      const win = [[0.02, 0.24], [0.29, 0.5], [0.55, 0.74]];
      lines.forEach((li, i) => {
        const [a, b] = win[i];
        tl.fromTo(li, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: 'power2.out', immediateRender: false }, a);
        tl.to(li, { autoAlpha: 0, y: -40, duration: 0.06, ease: 'power2.in' }, b);
      });
      tl.fromTo(cta, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out', immediateRender: false }, 0.8);
      tl.to({}, { duration: 0.12 });
      gsap.set(lines, { autoAlpha: 0 });
      gsap.set(cta, { autoAlpha: 0 });
    });
  }

  // Transição entre cenas: as cenas azuis abrem como uma cortina sobre o papel
  if (isHome) {
    d.querySelectorAll('.home .scene.on-navy').forEach((sec) => {
      gsap.fromTo(sec,
        { clipPath: 'inset(0% 5% 0% 5% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: true } });
    });
  }

  // Recalcula depois que fontes e imagens assentam
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
