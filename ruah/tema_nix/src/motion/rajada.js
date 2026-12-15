// Vento (Ruach: espírito, sopro, vento) na troca de camiseta: fios de vento finos e ondulados, como a fumaça das
// estampas, presos à borda do círculo da cor nova. A borda sai da ficha (à direita) e atravessa a tela para a
// esquerda; os fios vão na frente dela e deixam um rastro que se desfaz, cobrindo a fronteira entre a cor antiga e a
// nova. Leve: só linhas num canvas, desenhado apenas durante a troca.
export function rajada(canvas) {
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;
  function medir() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    W = r.width || innerWidth; H = r.height || innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  medir();
  addEventListener('resize', medir);

  // quanto o vento se estende para trás da borda (px): a borda anda isso além da tela para o vento sair inteiro
  const rastro = () => Math.max(0.45 * W, 320);

  let raf = 0;
  function sopra({ centro, ativo, meioY = 0.55, dir = -1, cor = '255,255,255' } = {}) {
    cancelAnimationFrame(raf);
    medir();
    const N = W < 700 ? 26 : 46;
    const fios = Array.from({ length: N }, (_, i) => {
      const banda = (i / N - 0.5);
      return {
        y: H * (meioY + banda * 1.25 + (Math.random() - 0.5) * 0.08),
        amp: 10 + Math.random() * 46,
        onda: 0.004 + Math.random() * 0.006,
        fase: Math.random() * Math.PI * 2,
        vel: 2 + Math.random() * 3,
        larg: Math.random() < 0.18 ? 2.2 + Math.random() * 2.4 : 0.6 + Math.random() * 1.1,
        comp: rastro() * (0.45 + Math.random() * 0.55),
        recuo: Math.random() * 90,
        a: 0.25 + Math.random() * 0.55,
      };
    });
    // faixas largas e suaves (o "corpo" do sopro, como fumaça)
    const faixas = Array.from({ length: 5 }, (_, i) => ({ y: H * (meioY - 0.3 + i * 0.15), amp: 30 + Math.random() * 40, fase: Math.random() * 6, larg: 40 + Math.random() * 70, comp: rastro() * 0.9 }));
    const t0 = performance.now();
    let fimT = 0;
    const passo = (agora) => {
      const t = (agora - t0) / 1000;
      if (!ativo() && !fimT) fimT = t;
      const some = fimT ? Math.max(0, 1 - (t - fimT) / 0.45) : 1;
      ctx.clearRect(0, 0, W, H);
      if (some <= 0) return;
      const cx = centro();
      ctx.lineCap = 'round';
      const desenha = (f, larg, alfa, res) => {
        const x0 = cx - 20 * dir + (f.recuo || 0) * dir; // cabeça do fio, logo à frente da borda
        const x1 = x0 - dir * f.comp; // cauda, atrás da borda
        const g = ctx.createLinearGradient(x0, 0, x1, 0);
        g.addColorStop(0, `rgba(${cor},0)`);
        g.addColorStop(0.08, `rgba(${cor},${alfa})`);
        g.addColorStop(1, `rgba(${cor},0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = larg;
        ctx.beginPath();
        for (let k = 0; k <= res; k++) {
          const u = k / res;
          const x = x0 + (x1 - x0) * u;
          const y = f.y + Math.sin(x * (f.onda || 0.003) + f.fase + t * (f.vel || 2)) * f.amp * (0.4 + u);
          if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      };
      for (const f of faixas) desenha(f, f.larg, 0.05 * some, 24);
      for (const f of fios) desenha(f, f.larg, f.a * some, 40);
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
  }
  return { sopra, medir, rastro };
}
