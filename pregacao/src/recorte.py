"""Recortes de pregação → Reels 9:16: corta o trecho, remove pausas longas (jump cut), trata o áudio da lapela,
legenda palavra por palavra (palavra da vez em amarelo) e gancho em texto nos primeiros segundos.
Uso: python3 recorte.py <video> <palavras.json> <ini> <fim> "<GANCHO>" <saida.mp4> [correções.json] [track.json]
track.json (de track.py) faz o enquadramento seguir o pregador: corte 9:16 com zoom ZOOM, movimento suavizado."""
import numpy as np
import sys, os, json, subprocess, tempfile, shutil, re
HERE = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(HERE, '../..'))
REND = os.path.join(RAIZ, 'augusto/src/motion/formatos/render_alpha.js')
GAP, PAD, HD = 0.6, 0.18, 3.2
ZOOM, YC = 2.5, 0.455   # 2,5x: pregador de cabeça às canelas; cabeça ~30% da tela
def xcmds(track, s0, d, path):
    """Enquadramento que segue o pregador: x por quadro via sendcmd (sem limite de expressão)."""
    if not track: return None
    W, H, xs = track['W'], track['H'], np.array(track['xs'])
    from statistics import median
    v = xs[:, 1].copy(); n = len(v)
    v = np.array([median(v[max(0, i - 2):i + 3]) for i in range(n)])  # mediana ~1 s
    for i in range(1, n): v[i] = v[i - 1] + 0.4 * (v[i] - v[i - 1])  # suavização ida
    for i in range(n - 2, -1, -1): v[i] = v[i + 1] + 0.4 * (v[i] - v[i + 1])  # e volta (sem atraso)
    cw = round(W / ZOOM / 2) * 2; ch = round(cw * 16 / 9 / 2) * 2
    y = min(max(H * YC - ch / 2, 0), H - ch)
    fr = np.arange(round(d * 30)) / 30
    x = np.interp(s0 + fr, xs[:, 0], v) - cw / 2
    x = np.clip(x, 0, W - cw)
    open(path, 'w').write(''.join(f'{t:.4f} crop x {xx:.0f};\n' for t, xx in zip(fr, x)))
    return f"sendcmd=f='{path}',crop={cw}:{ch}:{x[0]:.0f}:{y:.0f},"
def run(c): subprocess.run(c, check=True)
def main():
    src, wj, a, b, hook, out = sys.argv[1:7]; a, b = float(a), float(b)
    fix = json.load(open(sys.argv[7])) if len(sys.argv) > 7 else {}
    track = json.load(open(sys.argv[8])) if len(sys.argv) > 8 else None
    W = [w for w in json.load(open(wj)) if w[0] >= a - .05 and w[0] < b]
    sub, ini = [], a
    for k in range(len(W) - 1):
        if W[k + 1][0] - W[k][1] > GAP: sub.append((ini, W[k][1] + PAD)); ini = W[k + 1][0] - PAD
    sub.append((ini, b))
    tmp = tempfile.mkdtemp(prefix='rec_'); t = 0; words = []; lst = []
    for i, (s0, s1) in enumerate(sub):
        s0, s1 = max(s0, a), min(s1, b)
        if s1 - s0 < .25: continue
        n = round((s1 - s0) * 30); d = n / 30; p = f'{tmp}/p{i:03d}.mov'
        run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{s0:.3f}', '-i', src, '-vf', (xcmds(track, s0, d, f'{tmp}/c{i:03d}.txt') or '') + 'fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,format=yuv420p',
             '-af', f'aresample=48000,apad,atrim=0:{d:.4f},afade=t=in:d=0.02,afade=t=out:st={max(0, d - .02):.4f}:d=0.02', '-frames:v', str(n), '-ac', '2',
             '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-c:a', 'pcm_s16le', p])
        lst.append(p)
        for w in W:
            if s0 - .01 <= w[0] < s1: words.append([t + w[0] - s0, t + min(w[1], s1) - s0, w[2]])
        t += d
    total = t
    # legendas: até 3 palavras, quebra na pontuação; correções do texto
    caps, g = [], []
    for w in words:
        txt = fix.get(w[2], w[2])
        if not txt: continue
        g.append([w[0], w[1], txt])
        if len(g) == 3 or re.search(r'[.,?!:;]$', txt):
            caps.append([round(g[0][0], 2), round(g[-1][1] + .12, 2), [x[2].strip('.,;:').upper() for x in g], [round(x[0], 2) for x in g]]); g = []
    if g: caps.append([round(g[0][0], 2), round(g[-1][1] + .12, 2), [x[2].strip('.,;:').upper() for x in g], [round(x[0], 2) for x in g]])
    for k in range(len(caps) - 1): caps[k][1] = min(caps[k][1], caps[k + 1][0])
    open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in lst))
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c', 'copy', f'{tmp}/base.mov'])
    hp = os.path.join(HERE, f'_ov_{os.getpid()}.html')
    open(hp, 'w').write(open(os.path.join(HERE, 'overlay.html')).read().replace('__CAPS__', json.dumps(caps, ensure_ascii=False))
                        .replace('__HOOK__', json.dumps(hook, ensure_ascii=False)).replace('__HD__', str(HD)).replace('__TT__', 'tt' if os.environ.get('PERFIL') == 'tiktok' else ''))
    try: run(['node', REND, hp, f'{tmp}/ov', f'{total:.2f}', '30'])
    finally: os.remove(hp)
    fc = ("[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v];"
          "[0:a]highpass=f=80,afftdn=nf=-28,acompressor=threshold=-20dB:ratio=3:attack=10:release=200,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[au]")
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{tmp}/base.mov', '-framerate', '30', '-i', f'{tmp}/ov/%04d.png', '-filter_complex', fc, '-map', '[v]', '-map', '[au]',
         '-t', f'{total:.2f}', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '8M', '-bufsize', '16M', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
    json.dump({'caps': caps}, open(out.rsplit('.', 1)[0] + '_legendas.json', 'w'), ensure_ascii=False, indent=1)
    shutil.rmtree(tmp, ignore_errors=True); print('ok', out, round(total, 1))
if __name__ == '__main__': main()
