import sys, numpy as np
from PIL import Image
src,out,amt=sys.argv[1],sys.argv[2],float(sys.argv[3])
a=np.asarray(Image.open(src).convert('RGB')).astype(float)
lum=a.mean(-1,keepdims=True)/255
w=np.clip((lum-0.25)/0.6,0,1)**1.2*amt   # só meios-tons e luzes
tint=np.array([1.05,1.005,0.90])
a=a*(1+(tint-1)*w)
# sombras levemente frias/neutras para não virar sépia
s=np.clip((0.35-lum)/0.35,0,1)*amt
a=a*(1+(np.array([0.985,1.0,1.02])-1)*s)
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(out,quality=95)
