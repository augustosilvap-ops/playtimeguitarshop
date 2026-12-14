"""Segue o pregador com detecção de pessoa (YOLOv8n ONNX), 5 amostras/s.
Uso: python3 track_yolo.py <video> <saida.json>  → {W, H, xs: [[t, x_centro], ...]} (mesmo formato do track.py)
Modelo: /home/user/modelos/yolov8n.onnx (fora do git)."""
import sys, json, subprocess, numpy as np, onnxruntime as ort
MOD = '/home/user/modelos/yolov8n.onnx'; FPS = 5; SW, SH = 360, 640
src, out = sys.argv[1:3]
W, H = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', src],
                               capture_output=True, text=True).stdout.strip().split(','))
sess = ort.InferenceSession(MOD)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={FPS},scale={SW}:{SH}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
xs, prev, k = [], None, 0
while True:
    b = p.stdout.read(SW * SH * 3)
    if len(b) < SW * SH * 3: break
    img = np.zeros((640, 640, 3), np.uint8); ox = (640 - SW) // 2
    img[:, ox:ox + SW] = np.frombuffer(b, np.uint8).reshape(SH, SW, 3)
    o = sess.run(None, {'images': (img.transpose(2, 0, 1)[None] / 255.).astype(np.float32)})[0][0]
    cx, cy, bw, bh, conf = o[0], o[1], o[2], o[3], o[4]
    m = (conf > .3) & (cy > .25 * 640) & (cy < .8 * 640) & (bh > 60)   # pessoas no palco
    cand = [((cx[i] - ox) / SW * W, bh[i], conf[i]) for i in np.where(m)[0]]
    if cand:
        if prev is None: x = max(cand, key=lambda c: c[1] * c[2])[0]
        else: x = min(cand, key=lambda c: abs(c[0] - prev) - 200 * c[2])[0]
        if prev is not None and abs(x - prev) > W * .35 and len(cand) > 1: x = prev  # não pular para outra pessoa
        prev = x
    if prev is not None: xs.append([round(k / FPS, 2), round(float(prev), 1)])
    k += 1
if xs and xs[0][0] > 0: xs.insert(0, [0, xs[0][1]])
json.dump({'W': W, 'H': H, 'xs': xs}, open(out, 'w')); print('ok', out, len(xs))
