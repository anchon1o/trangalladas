# Xunta todo nun só index.html:  cd src && npm install && python3 build.py
import base64,os,hashlib
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
r=lambda f:open(f).read()
N='node_modules/@fontsource/'
ff=''.join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url(data:font/woff2;base64,{b(N+p)}) format('woff2');font-display:block}}\n" for n,w,p in[('Dela Gothic One','400','dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2'),('Familjen Grotesk','500 600','familjen-grotesk/files/familjen-grotesk-latin-500-normal.woff2'),('Familjen Grotesk','700','familjen-grotesk/files/familjen-grotesk-latin-700-normal.woff2')])
qr=open('node_modules/qrcode-generator/dist/qrcode.js').read()
h=f'''<!DOCTYPE html>
<html lang="gl"><head><meta charset="utf-8"><title>Trangalladas</title>
<meta name="claude:search" content="Trangalladas: xogo de festa de minixogos absurdos para a tele, co móbil de mando. A party game of 253 very short button-mashing and reaction minigames for 2 to 8 players: one screen shows the game, each phone is a controller. Flat colourful cartoon style with vegetable, seafood and everyday-object characters. Also has a single-screen mode against bots.">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffc62b"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="description" content="Minixogos absurdos para a tele, co móbil de mando"><link rel="icon" href="trangalladas.png"><link rel="apple-touch-icon" href="trangalladas.png"><link rel="manifest" href="manifest.json"><meta property="og:title" content="Trangalladas"><meta property="og:description" content="253 minixogos absurdos para a tele, co móbil de mando"><meta property="og:image" content="https://trangalladas.vercel.app/trangalladas.png"><style>
{r('style.css')}</style><script async src="https://cagar.vercel.app/carne-xogo.js"></script></head><body><div id="app"></div>
<style>
{ff}</style>
<script>/* qrcode-generator, Kazuhiko Arase, MIT */
{qr}</script>
<script>
{{
'''
h+='\n'.join(r(f+'.js') for f in['art','i18n','extras','games','games2','games3','games4','games5','games6','games7','games8','games9','games10','games11','games12','games13','games14','games15','games16','games17','games18','games19','games20','games21','games22','games23','games24','games25','games26','games27','games28','games29','games30','games31','games32','games33','fondos','grande','icons','minis','extras2','net','audio','musica','ctl','host','pad','sens','main'])
h+='\n}\n</script></body></html>\n'
v=hashlib.md5(h.encode()).hexdigest()[:10];h=h.replace('@VERSION@',v);open('../version.txt','w').write(v)
open('../index.html','w').write(h);print(len(h))
