# Trangalladas

100 minixogos absurdos para a tele, co móbil de mando. De 2 a 8 xogadores. *by ancho*

- **Tele:** abre a web, «Esta é a tele», e saen o código e o QR.
- **Móbiles:** escanean o QR ou escriben o código.
- **Só:** «Probar só aquí», contra robots.

## Como está feito

A web é un único `index.html` (Vercel publícao tal cal, sen compilar). O código por partes está en `src/`:

| Ficheiro | Que ten |
|---|---|
| `art.js` | personaxes, iconas e ficha de estilo |
| `games.js`, `games2.js`, `games3.js`, `games4.js`, `games5.js`, `games6.js`, `games7.js` | os minixogos |
| `host.js` | a tele: ruleta, roldas, quendas, puntos |
| `pad.js` | o mando |
| `net.js` | conexión: Supabase Realtime (proxecto `xogos`, sen táboas) e WebRTC |
| `i18n.js` | textos en gl, ca, eu, es |

Cada partida pregunta se gustou o xogo; os votos van á táboa `tra_votos` (Supabase `xogos`) e vense en `?votos`.

Para volver montar `index.html`: `cd src && npm install && python3 build.py`

Para probar un xogo concreto: `?tele&force=toupas` ou `?so&force=toupas`.
