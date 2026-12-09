"""RUAH · vídeos de ANÚNCIO de venda (v2, 09/12) — gancho no 1º segundo, preço na tela o tempo todo, legenda grande
(Cinzel em faixa escura), faixa "Natal na contramão" no topo, cartão final com "COMPRAR". Uso: python3 ad_video.py <roteiro> <saida.mp4>
Roteiros: 'fundador' (Augusto mostrando a coleção, voz real, IMG_2863 desespelhado) e 'rapido' (bastidor 12 s, só trilha)."""
import os, sys, json, subprocess, tempfile, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(HERE, '../../..'))
B = '/home/user/ruah_brutos'; C = '/home/user/brutos_camisas/IMG_2863.MOV'
REND = os.path.join(RAIZ, 'augusto/src/motion/formatos/render_alpha.js'); TRILHA = os.path.join(RAIZ, 'ruah/videos/mil/trilha_v2.mp3')
def bb(n): return f'{B}/IMG_{n}.MOV'
H = os.path.join(RAIZ, 'ruah/entregas/anuncios/higgsfield/')
# (arquivo, início, fim, lentidão, corte_x|None, espelhar, voz(volume), legenda)
ROT = {
 'fundador': [(bb('2065'), 0.0, 0.9, 2.0, None, False, 0, 'Feita para carregar uma mensagem.'),
              (C, 215.9, 220.6, 1.0, None, True, 1, 'O logo novo da RUAH: o sopro.'),
              (C, 221.2, 224.0, 1.0, None, True, 1, '^As estampas do Drop 01.'),
              (C, 247.9, 249.1, 1.0, None, True, 1, 'Gola canelada,'),
              (C, 251.9, 257.3, 1.0, None, True, 1, 'etiqueta estampada e um versículo por dentro.'),
              (C, 257.8, 261.8, 1.0, None, True, 1, 'Essa é a Coleção 001.')],
 'ia': [(H+'cena_grafite_a.mp4', 0.0, 3.2, 1.0, None, False, 0, 'Não é sobre o que vestimos.'),
         (H+'cena_amigos_a.mp4', 0.8, 3.6, 1.0, None, False, 0, 'É sobre o que carregamos.'),
         (H+'cena_igreja_a.mp4', 0.5, 3.5, 1.0, None, False, 0, 'Na rua. Na igreja. Onde você for.'),
         (H+'cena_neon_a.mp4', 1.0, 4.0, 1.0, None, False, 0, 'Oversized · 100% algodão')],
 'rapido':   [(bb('2081'), 3.6, 5.6, 1.0, None, False, 0, 'Não é sobre o que vestimos.'),
              (bb('2065'), 0.0, 0.8, 2.0, None, False, 0, 'É sobre o que carregamos.'),
              (bb('2071'), 0.2, 1.2, 1.3, None, False, 0, 'Oversized · 100% algodão'),
              (bb('2077'), 0.8, 1.8, 1.3, .60, False, 0, 'Versículo por dentro'),
              (bb('2083'), 0.0, 1.5, 1.0, None, False, 0, 'Feita no Brasil'),
              (bb('2138'), 14.5, 16.0, 1.0, .55, False, 0, '')]}
FIM = 2.6
GRADE = "eq=contrast=1.08:saturation=0.9:gamma=0.97,vignette=PI/5,noise=alls=4:allf=t"
def run(c): subprocess.run(c, check=True)
def main():
    rot, out = sys.argv[1], sys.argv[2]; tmp = tempfile.mkdtemp(prefix='ad_'); t = 0; caps = []; lst = []
    for i, (f, a, b, k, cx, flip, vol, leg) in enumerate(ROT[rot]):
        n = round((b - a) * k * 30); d = n / 30
        vf = ('hflip,' if flip else '') + f"setpts={k}*(PTS-STARTPTS),fps=30," + (f"crop=ih*9/16:ih:(iw-ih*9/16)*{cx}:0," if cx is not None else '') + "scale=1080:1920:flags=lanczos,format=yuv420p"
        af = (f"atempo=1,aresample=48000,loudnorm=I=-14:TP=-1.5,volume={vol}" if vol else "volume=0,aresample=48000") + f",apad,atrim=0:{d:.4f},afade=t=in:d=0.02,afade=t=out:st={max(0, d - .02):.4f}:d=0.02"
        p = f'{tmp}/s{i:02d}.mov'
        run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{a:.3f}', '-i', f, '-vf', vf, '-af', af, '-frames:v', str(n), '-ac', '2', '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-c:a', 'pcm_s16le', p])
        lst.append(p)
        if leg: caps.append([round(t + .05, 2), round(t + d, 2), leg.lstrip('^'), 't' if leg.startswith('^') else 'b'])
        t += d
    total = t; dur = total + FIM
    open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in lst))
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c', 'copy', f'{tmp}/base.mov'])
    hp = os.path.join(HERE, '_ad_ov.html')
    open(hp, 'w').write(open(os.path.join(HERE, 'ad_overlay.html')).read().replace('__CAPS__', json.dumps(caps, ensure_ascii=False)).replace('__END__', f'{total:.2f}'))
    try: run(['node', REND, hp, f'{tmp}/ov', f'{dur:.2f}', '30'])
    finally: os.remove(hp)
    mus = 0.35 if rot == 'fundador' else 1.0
    fc = (f"[0:v]tpad=stop_mode=add:color=black:stop_duration={FIM},{GRADE}[g];[g][1:v]overlay=0:0:format=auto,format=yuv420p[v];"
          f"[0:a]apad=pad_dur={FIM}[voz];[voz]asplit[v1][sc];[2:a]aresample=48000,volume={mus},afade=t=out:st={dur - 1.2:.2f}:d=1.2[m];"
          f"[m][sc]sidechaincompress=threshold=0.02:ratio=10:attack=15:release=300[d];[v1][d]amix=inputs=2:normalize=0,alimiter=limit=0.95[au]")
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{tmp}/base.mov', '-framerate', '30', '-i', f'{tmp}/ov/%04d.png', '-ss', '4', '-i', TRILHA,
         '-filter_complex', fc, '-map', '[v]', '-map', '[au]', '-t', f'{dur:.2f}', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M',
         '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out])
    shutil.rmtree(tmp, ignore_errors=True); print('ok', out, round(dur, 1))
if __name__ == '__main__': main()
