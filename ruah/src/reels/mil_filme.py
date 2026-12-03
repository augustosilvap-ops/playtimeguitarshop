"""RUAH · 1.000 seguidores — filme de bastidor (v2, 03/12; a v1 em motion foi reprovada: "cara de motion barato", "usar filmagem real",
"trilha/som ruins"). Filmagem real 4K/120 fps de /home/user/ruah_brutos em câmera lenta, cor de cinema (contraste, sombras frias,
luz quente, vinheta, grão), legendas mínimas em Cormorant, som real das ferramentas (prensa, etiquetador, embalagem) por baixo de
uma trilha de piano + cello (ElevenLabs) e cartão final com a logo. Uso: python3 mil_filme.py <saida.mp4>"""
import os, sys, json, subprocess, tempfile, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(HERE, '../../..'))
B = '/home/user/ruah_brutos'; TRILHA = os.path.join(RAIZ, 'ruah/videos/mil/trilha_v2.mp3'); REND = os.path.join(RAIZ, 'augusto/src/motion/formatos/render_alpha.js')
# (clipe, início, fim no bruto, lentidão k, corte x (0–1) se horizontal ou None, som do clipe (volume) ou 0, legenda)
EDL = [('2059', .45, 2.2, 1.6, None, 0, 'Antes de mil, foi uma.'),
       ('2069', 2.4, 4.0, 1.5, None, 0, ''),
       ('2062', 5.2, 7.6, 1.2, None, .55, 'Uma estampa de cada vez.'),
       ('2065', 0.0, 1.6, 2.2, None, 0, ''),
       ('2077', 0.5, 2.5, 1.5, .60, 0, 'Cada detalhe.'),
       ('2078', 3.0, 5.5, 1.2, .55, .5, ''),
       ('2081', 3.4, 6.4, 1.0, None, 0, 'Cada peça carrega uma mensagem.'),
       ('2138', 14.0, 17.0, 1.0, .55, .45, 'E cada uma chegou a alguém.'),
       ('2058', 0.0, 1.5, 1.6, None, 0, '')]
FIM = 3.4
GRADE = ("eq=contrast=1.10:saturation=0.84:gamma=0.96,colorbalance=rs=-0.02:bs=0.035:rm=0.0:rh=0.04:gh=0.01:bh=-0.035,"
         "curves=all='0/0.02 0.25/0.21 0.5/0.5 0.75/0.79 1/0.97',vignette=PI/4.2,noise=alls=6:allf=t")
def run(c): subprocess.run(c, check=True)
def main():
    out = sys.argv[1]; tmp = tempfile.mkdtemp(prefix='mil_'); t = 0.0; tx = []; lst = []; sons = []
    for i, (c, a, b, k, cx, vol, leg) in enumerate(EDL):
        n = round((b - a) * k * 30); d = n / 30
        crop = f"crop=ih*9/16:ih:(iw-ih*9/16)*{cx}:0," if cx is not None else ''
        p = f'{tmp}/s{i:02d}.mp4'
        run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{a:.3f}', '-i', f'{B}/IMG_{c}.MOV', '-an', '-vf',
             f"setpts={k}*(PTS-STARTPTS),fps=30,{crop}scale=1080:1920:flags=lanczos,format=yuv420p", '-frames:v', str(n),
             '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', p])
        lst.append(p)
        if vol: sons.append((c, a, min(b, a + d / k + .3), k, t, vol))
        if leg: tx.append([round(t + .25, 2), round(t + d - .1, 2), leg])
        t += d
    total = t
    open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in lst))
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c', 'copy', f'{tmp}/base.mp4'])
    dur = total + FIM
    html = open(os.path.join(HERE, 'mil_overlay.html')).read().replace('__TX__', json.dumps(tx, ensure_ascii=False)).replace('__END__', f'{total:.2f}')
    hp = os.path.join(HERE, '_mil_ov.html'); open(hp, 'w').write(html)
    try: run(['node', REND, hp, f'{tmp}/ov', f'{dur:.2f}', '30'])
    finally: os.remove(hp)
    # sons reais das ferramentas, desacelerados junto com a imagem
    ins, fl = [], []
    for j, (c, a, b, k, at, vol) in enumerate(sons):
        ins += ['-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', f'{B}/IMG_{c}.MOV']
        fl.append(f"[{4 + j}:a]aresample=48000,asetrate=48000/{k},aresample=48000,highpass=f=80,volume={vol},adelay={int(at * 1000)}|{int(at * 1000)}[f{j}]")
    fc = (f"[0:v]tpad=stop_mode=add:color=black:stop_duration={FIM},{GRADE}[g];[g][1:v]overlay=0:0:format=auto,format=yuv420p[v];"
          f"[2:a]aresample=48000,volume=1.0,afade=t=in:d=0.8,afade=t=out:st={dur - 1.6:.2f}:d=1.6[mu];" + ';'.join(fl) + ';'
          f"[mu]{''.join(f'[f{j}]' for j in range(len(sons)))}amix=inputs={1 + len(sons)}:normalize=0,alimiter=limit=0.92[au]")
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{tmp}/base.mp4', '-framerate', '30', '-i', f'{tmp}/ov/%04d.png', '-i', TRILHA, '-f', 'lavfi', '-t', '1', '-i', 'anullsrc', *ins,
         '-filter_complex', fc, '-map', '[v]', '-map', '[au]', '-t', f'{dur:.2f}', '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '10M', '-bufsize', '20M',
         '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
    shutil.rmtree(tmp, ignore_errors=True); print('ok', out, round(dur, 1), tx)
if __name__ == '__main__': main()
