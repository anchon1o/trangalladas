# xunta as miniaturas nunha soa imaxe e escribe a orde en minis.js
from PIL import Image
import os
K=open('keys.txt').read().strip().split(',');K=[k for k in K if os.path.exists(f'sim/{k}.png')];Z,N=200,15
o=Image.new('RGB',(N*Z,-(-len(K)//N)*Z))
for i,k in enumerate(K):o.paste(Image.open(f'sim/{k}.png').resize((Z,Z),Image.LANCZOS),(i%N*Z,i//N*Z))
o.save('../trangalladas/iconas.webp',quality=80,method=6)
open('../trangalladas/src/minis.js','w').write("/* miniaturas: os símbolos de icons.js con acabado (contorno, luz e sombra) nunha soa imaxe (iconas.webp), na orde desta lista. Xéranse con ferramentas/simbolos.py */\nconst MINK='"+' '.join(K)+"'.split(' '),MINZ=%d,MINN=%d;\n"%(Z,N))
print(len(K),o.size,os.path.getsize('../trangalladas/iconas.webp'))
