
/* ── ANO ATUAL ──────────────────────────────────── */
const anoEl = document.getElementById('ano');
if (anoEl) anoEl.textContent = new Date().getFullYear();

/* ── HEADER SCROLL ──────────────────────────────── */
const header = document.getElementById('header');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 55);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── ACTIVE NAV LINK ────────────────────────────── */
const nls = document.querySelectorAll('.nl');
const secs = document.querySelectorAll('section[id]');

function markActive() {
  const y = window.scrollY + 130;
  secs.forEach(s => {
    if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
      nls.forEach(n => {
        n.classList.toggle('active', n.getAttribute('href') === '#' + s.id);
      });
    }
  });
}
window.addEventListener('scroll', markActive, { passive: true });

/* ── HAMBURGUER ─────────────────────────────────── */
const hbg  = document.getElementById('hbg');
const menu = document.getElementById('navMenu');

hbg.addEventListener('click', () => {
  const open = hbg.classList.toggle('open');
  menu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Fecha ao clicar num link
nls.forEach(n => n.addEventListener('click', closeMenu));

// Fecha ao clicar fora
document.addEventListener('click', e => {
  if (menu.classList.contains('open') &&
      !menu.contains(e.target) && !hbg.contains(e.target)) {
    closeMenu();
  }
});

function closeMenu() {
  hbg.classList.remove('open');
  menu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── SCROLL REVEAL ──────────────────────────────── */
const reveals = document.querySelectorAll('.reveal');

const revObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // Delay escalonado por grupo
    const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
    const idx = siblings.indexOf(entry.target);
    entry.target.style.transitionDelay = (idx * 0.075) + 's';
    entry.target.classList.add('on');
    revObs.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

reveals.forEach(el => revObs.observe(el));

/* ── SCROLL SUAVE ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 75, behavior: 'smooth' });
  });
});

/* ── BOTÃO WPP FLUTUANTE ────────────────────────── */
const wppBtn = document.getElementById('wppBtn');
if (wppBtn) {
  // Começa oculto
  Object.assign(wppBtn.style, {
    opacity: '0',
    transform: 'scale(.75) translateY(14px)',
    transition: 'opacity .4s ease, transform .4s ease',
    pointerEvents: 'none'
  });

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 280;
    wppBtn.style.opacity       = show ? '1' : '0';
    wppBtn.style.transform     = show ? 'scale(1)' : 'scale(.75) translateY(14px)';
    wppBtn.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });
}

/* ── MÁSCARA TELEFONE ───────────────────────────── */
const telInput = document.getElementById('tel');
if (telInput) {
  telInput.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if      (v.length <= 2)  v = v;
    else if (v.length <= 7)  v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    else if (v.length <= 10) v = `(${v.slice(0,2)}) ${v.slice(2,6)}-${v.slice(6)}`;
    else                     v = `(${v.slice(0,2)}) ${v.slice(2,3)} ${v.slice(3,7)}-${v.slice(7)}`;
    e.target.value = v;
  });
}

/* ── FORMULÁRIO → WHATSAPP ──────────────────────── */
const form     = document.getElementById('contatoForm');
const fSuccess = document.getElementById('fSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const tel  = document.getElementById('tel').value.trim();
    const srv  = document.getElementById('srv').value;
    const msg  = document.getElementById('msg').value.trim();

    // Validação mínima
    if (!nome || !tel) {
      // Sacudir formulário
      const wrap = form.closest('.ct-form-wrap');
      wrap.style.animation = 'shake .4s ease';
      setTimeout(() => wrap.style.animation = '', 500);
      return;
    }

    // Monta mensagem
    let txt = `Olá! Meu nome é *${nome}*.`;
    if (tel) txt += `\n📞 Contato: ${tel}`;
    if (srv) txt += `\n✂️ Serviço: ${srv}`;
    if (msg) txt += `\n💬 ${msg}`;

    window.open(
      `https://wa.me/5598970066797?text=${encodeURIComponent(txt)}`,
      '_blank', 'noopener'
    );

    form.style.display = 'none';
    fSuccess.classList.remove('hidden');

    setTimeout(() => {
      form.reset();
      form.style.display = '';
      fSuccess.classList.add('hidden');
    }, 5000);
  });
}

/* ── ANIMAÇÃO SHAKE ─────────────────────────────── */
const shakeCSS = document.createElement('style');
shakeCSS.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-7px); }
    40%      { transform: translateX(7px); }
    60%      { transform: translateX(-4px); }
    80%      { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeCSS);

/* ── HERO: PARALLAX LEVE ────────────────────────── */
const heroBg = document.querySelector('.hero-bg-img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `scale(1.04) translateY(${y * 0.18}px)`;
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════════════
   MULTI-CAROUSEL ENGINE — v3
   ─ Mostra múltiplos itens por vez (via CSS var)
   ─ Navega página a página
   ─ Dots como pílulas (página, não item individual)
   ─ Autoplay leve (5 s), pausa ao hover/touch/foco
   ─ Suporte a swipe touch
   ─ Reutilizável via MultiCarousel(config)
══════════════════════════════════════════════════ */
function MultiCarousel({ trackId, prevId, nextId, dotsId, autoplayMs = 0 }) {
  const track   = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const dotsWrap = document.getElementById(dotsId);

  if (!track || !prevBtn || !nextBtn) return null;

  const items = [...track.querySelectorAll('.mc-item')];
  if (!items.length) return null;

  /* ── Estado ── */
  let pageIndex  = 0;
  let autoTimer  = null;
  let isPaused   = false;

  /* ── Quantos itens cabem na janela ── */
  function visibleCount() {
    // Lê a CSS custom property --mc-visible definida no track
    const raw = getComputedStyle(track).getPropertyValue('--mc-visible').trim();
    return parseInt(raw, 10) || 1;
  }

  /* ── Total de páginas ── */
  function pageCount() {
    return Math.ceil(items.length / visibleCount());
  }

  /* ── Largura de um item (incluindo gap) ── */
  function itemStep() {
    if (items.length < 2) return items[0].offsetWidth;
    return items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left;
  }

  /* ── Ajusta largura dos items via JS para preencher viewport ── */
  function sizeItems() {
    const visible = visibleCount();
    const vw      = track.parentElement.clientWidth; // viewport = .mc-viewport
    const gap     = parseFloat(getComputedStyle(track).gap) || 16;
    const w       = (vw - gap * (visible - 1)) / visible;
    items.forEach(el => { el.style.width = w + 'px'; });
  }

  /* ── Vai para uma página ── */
  function goTo(page) {
    const total = pageCount();
    pageIndex = Math.max(0, Math.min(page, total - 1));

    const visible = visibleCount();
    const step    = itemStep();
    const offset  = pageIndex * visible * step;

    track.style.transform = `translateX(-${offset}px)`;

    updateDots();
    updateArrows();
  }

  /* ── Dots ── */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const total = pageCount();
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.className   = 'mc-dot' + (i === 0 ? ' is-active' : '');
      btn.setAttribute('aria-label', `Página ${i + 1}`);
      btn.setAttribute('role', 'tab');
      btn.addEventListener('click', () => { goTo(i); resetAutoplay(); });
      dotsWrap.appendChild(btn);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('.mc-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === pageIndex);
    });
  }

  /* ── Setas ── */
  function updateArrows() {
    prevBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount() - 1;
  }

  /* ── Autoplay ── */
  function startAutoplay() {
    if (!autoplayMs || isPaused) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (isPaused) return;
      const next = pageIndex + 1 < pageCount() ? pageIndex + 1 : 0;
      goTo(next);
    }, autoplayMs);
  }

  function stopAutoplay()  { clearInterval(autoTimer); }
  function resetAutoplay() { stopAutoplay(); startAutoplay(); }

  function pause()  { isPaused = true;  stopAutoplay(); }
  function resume() { isPaused = false; startAutoplay(); }

  /* ── Touch / Swipe ── */
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    pause();
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) {
      dx > 0 ? goTo(pageIndex + 1) : goTo(pageIndex - 1);
    }
    resume();
  }, { passive: true });

  /* ── Pausa ao hover ── */
  const outer = track.closest('.mc-outer');
  if (outer) {
    outer.addEventListener('mouseenter', pause);
    outer.addEventListener('mouseleave', resume);
    outer.addEventListener('focusin',    pause);
    outer.addEventListener('focusout',   resume);
  }

  /* ── Setas ── */
  prevBtn.addEventListener('click', () => { goTo(pageIndex - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { goTo(pageIndex + 1); resetAutoplay(); });

  /* ── Resize: recalcula ── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      sizeItems();
      buildDots();
      goTo(0);          // volta ao início para evitar offset errado
      startAutoplay();
    }, 180);
  }, { passive: true });

  /* ── Init ── */
  sizeItems();
  buildDots();
  goTo(0);
  startAutoplay();

  return { goTo, pause, resume };
}

/* ── PRODUTOS (11 itens, autoplay 5 s) ──────────── */
MultiCarousel({
  trackId:    'prodTrack',
  prevId:     'prodPrev',
  nextId:     'prodNext',
  dotsId:     'prodDots',
  autoplayMs: 5000
});

/* ── AVALIAÇÕES (7 itens, autoplay 6 s) ─────────── */
MultiCarousel({
  trackId:    'avTrack',
  prevId:     'avPrev',
  nextId:     'avNext',
  dotsId:     'avDots',
  autoplayMs: 6000
});

/* ── FALLBACK IMAGENS DE AVALIAÇÃO ──────────────── */
document.querySelectorAll('.mc-item--av .av-slide-inner img').forEach(img => {
  img.addEventListener('error', function () {
    this.closest('.av-slide-inner').classList.add('av-placeholder');
  });
});