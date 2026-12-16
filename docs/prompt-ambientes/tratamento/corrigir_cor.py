import sys, numpy as np
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
hsv = np.asarray(im.convert('HSV')).astype(float)
h, s, v = hsv[...,0]*360/255, hsv[...,1], hsv[...,2]
# laranja/âmbar (10–50°): tira saturação forte, mantém um calor leve
m = np.clip(1 - np.abs(h-28)/26, 0, 1)
s = s*(1 - 0.62*m)
# amarelos-verdes (50–75°, vegetação ao sol) um pouco menos gritantes
m2 = np.clip(1 - np.abs(h-60)/18, 0, 1); s = s*(1-0.25*m2)
hsv2 = np.stack([hsv[...,0], np.clip(s,0,255), v], -1).astype(np.uint8)
a = np.asarray(Image.fromarray(hsv2,'HSV').convert('RGB')).astype(float)
# balanço de branco: puxa a média dos tons claros para neutro-quente
lum = a.mean(-1); hi = lum>120
gain = a[hi].mean(0); gain = gain.mean()/gain
gain = 1 + (gain-1)*0.7
a = a*gain
# contraste um pouco mais suave e pretos levemente levantados (cara de filme)
a = 8 + a*0.97
a = np.clip(a,0,255)
Image.fromarray(a.astype(np.uint8)).save(out, quality=95)
print('gain', gain.round(3))
