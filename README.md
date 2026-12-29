# Trangalladas

255 minixogos absurdos para a tele, co móbil de mando. De 2 a 8 xogadores (e ata 16 nun día de moita xente: 218 probas admiten 12 á vez e 130, 16). *by ancho*

- **Tele:** abre a web, «Esta é a tele», e saen o código e o QR.
- **Móbiles:** escanean o QR ou escriben o código.
- **Só:** «Probar só aquí», contra robots.

## Como está feito

A web é un único `index.html` (Vercel publícao tal cal, sen compilar). O código por partes está en `src/`:

| Ficheiro | Que ten |
|---|---|
| `art.js` | personaxes, iconas e ficha de estilo |
| `games.js`, `games2.js`, `games3.js`, `games4.js`, `games5.js`, `games6.js`, `games7.js`… `games14.js` | os minixogos |
| `host.js` | a tele: ruleta, roldas, quendas, puntos |
| `pad.js` | o mando |
| `net.js` | conexión: Supabase Realtime (proxecto `xogos`, sen táboas) e WebRTC |
| `musica.js` | que tema soa en cada momento e a gramola (`?musica`) |
| `i18n.js` | textos en gl, ca, eu, es |

Cada partida pregunta se gustou o xogo; os votos van á táboa `tra_votos` (Supabase `xogos`) e vense en `?votos`.

Os comentarios dos móbiles (ata 1000 caracteres) van a `tra_comentarios`; `feito` leva a data na que se atenderon e queda baleiro nos pendentes.

Para volver montar `index.html`: `cd src && npm install && python3 build.py`

Para probar un xogo concreto: `?tele&force=toupas` ou `?so&force=toupas`.

## Mandos, teclado e rato

Ademais dos móbiles, no aparello da tele pódese xogar con:

- **Mandos** (PlayStation, Xbox, Switch…) por USB ou Bluetooth: preme un botón na sala para entrar. Chrome e Edge só ven 4 á vez.
- **Teclado**, ata dúas persoas: letras (WASD) e frechas (+ Enter).
- **Rato**: botón «+ Rato» na sala. Apunta á zona e fai clic.

Quen use un ordenador, tableta ou consola con navegador como mando (polo código da sala) tamén pode usar o seu teclado ou mando.
O reparto de botóns está en `src/ctl.js` (función `BIND`), e as lendas da tele debúxanse a partir del.

## Modos e extras

- `extras.js`: complementos, coroa, xestos ao gañar e voces dos personaxes.
- `minis.js` + `iconas.webp` (na raíz): miniaturas dos xogos, sacadas de partidas simuladas. Se faltan, úsanse os debuxos de `icons.js`.
- `extras2.js`: modos (rápida, eliminatoria, equipos, tema, elixe a última posición), premios, comentarista, repetición, foto, récords e historial.
- `?historial` abre o historial e os récords desa pantalla. `?f=…` abre a foto dunha partida (vai enteira no enderezo).

## Música

Os 46 temas están gravados en `musica/*.mp3`. As partituras (notación ABC, acordes e instrumentos) están en `ferramentas/musica/temas.py`; `motor.py` convérteas en notas, `son.mjs` tócaas cun banco de instrumentos gravados e `fai.py [ids]` mestura e garda (a melodía sempre por riba do resto, tamén nun altofalante de móbil). A muiñeira é a do sintetizador orixinal (`orixinal.py`) con percusión gravada. `choque.py`, `rango.py` e `colgadas.py` revisan a harmonía, a tesitura e que ningunha nota quede soando de máis.

O banco é MuseScore General (S. Christian Collins, licenza MIT; vén no paquete de npm `@librescore/sf3`) e tócao `spessasynth_core`; os dous van fóra do repositorio, no cartafol que diga a variable `SF`.

Para cambiar un tema polo doutra persoa ou programa abonda con substituír o seu mp3, se o bucle dura o mesmo que di `src/musica.js`; o ficheiro leva 0,1 s de antes do principio e 0,25 s de despois do final.
