(() => {
  const ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg>',
  };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init(root) {
    if (root.dataset.bswReady) return;
    root.dataset.bswReady = '1';
    const items = [...root.querySelectorAll('.bsw-item')];
    if (!items.length) return;
    const view = document.createElement('div');
    view.className = 'bsw-view';
    view.hidden = true;
    view.setAttribute('role', 'dialog');
    view.setAttribute('aria-modal', 'true');
    view.setAttribute('aria-label', root.dataset.label || 'Par em destaque');
    view.style.cssText = root.getAttribute('style') || '';
    view.innerHTML = `<div class="bsw-view-bg"></div>
      <div class="bsw-stage"><div class="bsw-spot"></div><img class="bsw-big" alt=""><div class="bsw-ped"></div></div>
      <div class="bsw-info"><p class="bsw-code"></p><h3 class="bsw-name"></h3>
        <div class="bsw-meta"><span class="bsw-nota"></span><p class="bsw-price"></p></div>
        <p class="bsw-desc"></p>
        <a class="bsw-cta" href="#"><span>${root.dataset.cta || 'Ver o par'} →</span></a>
        <p class="bsw-count"></p></div>
      <button class="bsw-nav bsw-prev" aria-label="Par anterior">${ICON.l}</button>
      <button class="bsw-nav bsw-next" aria-label="Próximo par">${ICON.r}</button>
      <button class="bsw-x" aria-label="Fechar">${ICON.x}</button>`;
    view.dataset.for = root.id;
    document.querySelectorAll('.bsw-view').forEach((v) => { if (v.dataset.for === root.id) v.remove(); });
    document.body.appendChild(view);
    const $ = (s) => view.querySelector(s);
    const big = $('.bsw-big'), ped = $('.bsw-ped');
    let idx = -1, busy = false, opener = null;

    const fill = (i) => {
      const d = items[i].dataset;
      big.src = d.img; big.alt = d.name || '';
      $('.bsw-code').textContent = d.code || '';
      $('.bsw-name').textContent = d.name || '';
      $('.bsw-nota').textContent = d.nota || '';
      $('.bsw-price').textContent = d.price || '';
      $('.bsw-desc').textContent = d.desc || '';
      const a = $('.bsw-cta');
      if (d.url) { a.href = d.url; a.hidden = false; } else a.hidden = true;
      $('.bsw-count').textContent = `${i + 1} de ${items.length} na parede`;
    };
    const placePed = () => {
      const r = big.getBoundingClientRect(), s = $('.bsw-stage').getBoundingClientRect();
      ped.style.top = (r.bottom - s.top - 2) + 'px';
    };
    const loaded = (img) => img.complete && img.naturalWidth ? Promise.resolve() : new Promise((ok) => { img.onload = img.onerror = () => ok(); });
    // retângulo real ocupado pela imagem dentro da caixa (object-fit: contain, alinhada embaixo)
    const box = (img) => {
      const r = img.getBoundingClientRect(), nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
      const k = Math.min(r.width / nw, r.height / nh), w = nw * k, h = nh * k;
      return { x: r.left + (r.width - w) / 2, y: r.bottom - h, w, h };
    };
    // voo do par: um clone posicionado no destino, animado a partir da origem
    const fly = (src, from, to, dur, tilt) => {
      const c = document.createElement('img');
      c.className = 'bsw-fly'; c.src = src; c.alt = '';
      Object.assign(c.style, { left: to.x + 'px', top: to.y + 'px', width: to.w + 'px', height: to.h + 'px' });
      document.body.appendChild(c);
      const t0 = `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.w / to.w})`;
      const frames = tilt
        ? [{ transform: t0 }, { transform: 'translate(0,-18px) scale(1.02) rotate(-4deg)', offset: 0.72 }, { transform: 'none' }]
        : [{ transform: t0 }, { transform: 'none' }];
      frames.forEach((f) => { f.transformOrigin = '0 0'; });
      return c.animate(frames, { duration: dur, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).finished.then(() => c);
    };

    async function open(i) {
      if (busy) return; busy = true;
      idx = i; opener = items[i];
      fill(i);
      big.classList.remove('is-ready');
      view.hidden = false;
      document.documentElement.classList.add('bsw-lock');
      await loaded(big);
      placePed();
      requestAnimationFrame(() => view.classList.add('is-on'));
      const shoe = items[i].querySelector('.bsw-shoe');
      if (!reduce()) {
        items[i].classList.add('is-out');
        const c = await fly(big.src, box(shoe), box(big), 760, true);
        big.classList.add('is-ready'); c.remove();
      } else big.classList.add('is-ready');
      $('.bsw-x').focus({ preventScroll: true });
      busy = false;
    }
    async function close() {
      if (busy || idx < 0) return; busy = true;
      const item = items[idx], shoe = item.querySelector('.bsw-shoe');
      view.classList.remove('is-on');
      if (!reduce()) {
        item.scrollIntoView({ block: 'nearest', inline: 'center' });
        const from = box(big);
        big.classList.remove('is-ready');
        item.classList.add('is-out');
        const c = await fly(big.src, from, box(shoe), 560, false);
        item.classList.remove('is-out');
        c.remove();
      } else { big.classList.remove('is-ready'); item.classList.remove('is-out'); }
      view.hidden = true;
      document.documentElement.classList.remove('bsw-lock');
      opener?.focus({ preventScroll: true });
      idx = -1; busy = false;
    }
    async function step(dir) {
      if (busy || idx < 0) return; busy = true;
      items[idx].classList.remove('is-out');
      const n = (idx + dir + items.length) % items.length;
      const out = reduce() ? null : big.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-dir * 120}px)`, opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
      if (out) await out.finished;
      idx = n; fill(n); await loaded(big); placePed();
      items[n].classList.add('is-out');
      if (!reduce()) await big.animate([{ transform: `translateX(${dir * 120}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
      out?.cancel();
      busy = false;
    }

    items.forEach((it, i) => it.addEventListener('click', () => open(i)));
    $('.bsw-x').addEventListener('click', close);
    $('.bsw-prev').addEventListener('click', () => step(-1));
    $('.bsw-next').addEventListener('click', () => step(1));
    $('.bsw-view-bg').addEventListener('click', close);
    view.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        const f = [...view.querySelectorAll('button,a:not([hidden])')];
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    let sx = null;
    $('.bsw-stage').addEventListener('pointerdown', (e) => { sx = e.clientX; });
    $('.bsw-stage').addEventListener('pointerup', (e) => { if (sx != null && Math.abs(e.clientX - sx) > 50) step(e.clientX < sx ? 1 : -1); sx = null; });
    addEventListener('resize', () => { if (idx >= 0) placePed(); });
  }

  const boot = () => document.querySelectorAll('.bsw').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  document.addEventListener('shopify:section:load', boot);
})();
