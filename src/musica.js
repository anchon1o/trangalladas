/* ===== MÚSICA ===== os temas están gravados en musica/*.mp3. As partituras (en notación ABC), os instrumentos e o que os grava están en ferramentas/musica/
 [ficheiro, tipo, nome, segundos exactos do bucle] */
const VOL=.55,TEMAS=[['espera','menu','Sala de espera',48.81356],
 ['merenda','menu','Merenda',57.6],
 ['cafe','menu','Café con xeo',62.60868],
 ['preparados','entre','Preparados',43.63637],
 ['agora','entre','Que vén agora?',44.30769],
 ['escaparate','entre','Escaparate',49.65517],
 ['t0','festa','Muiñeira',24.94803],
 ['t1','festa','Charanga',37.89474],
 ['t2','festa','Romaría en menor',30.66896],
 ['t3','festa','Valse tolo',19.58481],
 ['t4','festa','Pasodobre',29.12002],
 ['t5','festa','Surf',23.10002],
 ['t6','festa','Polca',24.2259],
 ['t7','festa','Habanera',33.5219],
 ['t8','festa','Boogie',23.37472],
 ['t9','festa','Ska',22.29034],
 ['t10','festa','Xota',24.34866],
 ['t11','festa','Tarantela',23.47907],
 ['t12','festa','Klezmer',29.06132],
 ['t13','festa','Country',23.31172],
 ['t14','festa','Disco',30.28238],
 ['t15','festa','Chachachá',28.48698],
 ['afondo','carreira','A fondo',34.6988],
 ['senfreos','carreira','Sen freos',33.48837],
 ['galope','carreira','Galope',36.45569],
 ['contrarreloxo','carreira','Contrarreloxo',35.12195],
 ['dousrodas','carreira','Dúas rodas',38.4],
 ['contaatras','tension','Conta atrás',45.71429],
 ['fio','tension','O fío vermello',36.52175],
 ['casecase','tension','Case, case',41.73914],
 ['tictac','tension','Tic, tac',28.42104],
 ['cordafrouxa','tension','Corda frouxa',52.36363],
 ['ollo','punteria','Ollo de falcón',57.6],
 ['dedos','punteria','Dedos finos',49.65517],
 ['pulso','punteria','Pulso firme',46.45161],
 ['menos','punteria','Canto menos, mellor',53.33333],
 ['cabecina','enxeno','Cabeciña',53.33333],
 ['enigma','enxeno','Enigma',58.77551],
 ['pensa','enxeno','Pensa, pensa',53.33333],
 ['faiado','misterio','Pantasmas no faiado',61.2766],
 ['cama','misterio','Debaixo da cama',49.65517],
 ['granfinal','final','A gran final',51.42857],
 ['podio','final','Podio',55.38463],
 ['estadio','final','Estadio',48.81356],
 ['heroes','final','Heroes',45.71429],
 ['asalto','final','Último asalto',41.73914]].map(([id,c,nome,d])=>({id,c,nome,d}));
const MUSI=(()=>{
 const lista=()=>TEMAS;
 /* baixa o tema cando vai facer falta e garda os últimos. O ficheiro trae un anaco de máis por cada lado para que o bucle non teña costura */
 const CA=new Map;const prep=id=>{const S=TEMAS.find(q=>q.id==id);if(!S||!AU.c)return null;let q=CA.get(id);if(!q||q.ko&&now()-q.ko>20){q={};CA.set(id,q);fetch('musica/'+id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>{const p=AU.c.decodeAudioData(b,ok,ko);p?.catch?.(()=>{})})).then(b=>{q.b=b;q.d=S.d},()=>q.ko=now());while(CA.size>6){const k=[...CA.keys()].find(k=>k!=id&&k!=MUSI.id);if(k==null)break;CA.delete(k)}}else{CA.delete(id);CA.set(id,q)}return q};
 /* unha bolsa por tipo: non se repite ningunha ata que saian todas */
 const BO={};const saca=c=>{let b=BO[c];if(!b?.length)b=BO[c]=shuffle(lista().filter(q=>q.c==c).map(q=>q.id));return b.pop()};
 return{lista,prep,saca,id:null,
  /* chámase en cada fotograma co que ten que soar: tema (ou null), velocidade e volume */
  soa(id,ve=1,vo=1){if(!AU.c)return;const t=AU.c.currentTime;if(!AU.on)id=null;if(id!=this.id){if(this.sx){AU.play(0);this.sx=0}const s=this.s;if(s){s.g.gain.cancelScheduledValues(t);s.g.gain.setTargetAtTime(0,t,.07);try{s.n.stop(t+.5)}catch{}}this.s=null;this.id=id}if(!id)return;
   if(!this.s){const q=prep(id);if(!q)return;/* sen rede ou sen ficheiro: a musiquiña sintetizada de sempre */if(q.ko){if(vo){AU.play(id=='espera'?6.2:7.2);this.sx=1}else AU.play(0);return}if(!q.b)return;const n=AU.c.createBufferSource(),g=AU.c.createGain();n.buffer=q.b;n.loop=true;n.loopStart=.05;n.loopEnd=.05+q.d;g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(VOL*vo,t,.03);n.connect(g);g.connect(AU.m);n.start(t+.02,.1);this.s={n,g,ve:1,vo}}
   const s=this.s;if(s.ve!=ve){s.ve=ve;s.n.playbackRate.setTargetAtTime(ve,t,.12)}if(s.vo!=vo){s.vo=vo;s.g.gain.setTargetAtTime(VOL*vo,t,vo?.12:.012)}}}})();
/* que música leva cada xogo: primeiro os que teñen carácter propio, despois polo seu tipo */
const MUSX={misterio:'pantasmas momia zombis armario invisibles neboa ouija caverna',
 carreira:'carreira vallas coches slot cruza carril parkour natacion trainera serpe eslalon costa lava portas patas cuadrigas regata gato rabos autos tornado muxe gaita empacho rodillo cisterna surf cinta gaivota tomates cespede paseo voa cuantico canas aparca telefono manivela tubos conquista tanques dentadas',
 tension:'bomba cable topo crocodilo caixaforte hospital corda muino pataca peonzas sumo xeo torre raio laser parede moeda apostas chanled petardos bala avoa garda equilibrio cesta redondo coroa balanza pezas vias zombis polgar duelo xa rasca trileiro axita acantilado pementos',
 punteria:'limbo diana canastra arco bolos porterias golf curling penalti beisbol tenis martelo doce crono recta canon aterra pesca cunca afiador tiro esgrima raiosx chave esqui',
 festa:'ritmo coreo cadeiras estatuas pinata entroido fogueira traca tarta velas martelo caramelos pinchos bocadillo comanda sardinas tortilla calson futbol volei sofa piramide foto debuxo vikingos cinemudo'};
const MUTI=k=>{for(const c of['festa','misterio','tension','punteria','carreira'])if((' '+MUSX[c]+' ').includes(' '+k+' '))return c;const q=TIPOS[k]||[];for(const[t,c]of[['cab','enxeno'],['oll','enxeno'],['pun','punteria'],['fes','festa'],['equ','festa'],['ref','tension'],['sor','tension'],['mov','carreira'],['rap','carreira'],['sal','tension'],['dep','carreira'],['mob','enxeno']])if(q.includes(t))return c;return'festa'};

/* a gramola: todos os temas, para escoitalos e dicir que parecen */
function gramola(){clean();app.className='votos hst gra';let on=null,iv=0;const L2=['menu','entre','festa','carreira','tension','punteria','enxeno','misterio','final'];clean=()=>{clearInterval(iv);MUSI.soa(null)};
 const d=()=>{app.innerHTML=`<main><h1>${L('mu_tit')}</h1><p>${L('mu_x')}</p><div class="lst"></div></main>`;const c=$('<div class="cor"></div>'),x=X();x.onclick=()=>{clean();location.href=location.pathname};c.append(flags(),x);app.append(c);const l=app.querySelector('.lst');
  for(const k of L2){const h=$('<h2></h2>'),T1=MUSI.lista().filter(q=>q.c==k);h.textContent=L('mu_'+k)+' · '+T1.length;l.append(h);for(const S of T1){const e=$(`<div class="mt"><button class="pl"><i></i><b></b></button><button class="pe" aria-label="${L('contar')}">✎</button></div>`),b=e.firstChild;b.querySelector('b').textContent=S.nome;b.dataset.i=S.id;b.onclick=()=>{AU.go();AU.on=true;on=on==S.id?null:S.id};
    e.querySelector('.pe').onclick=()=>{const v=e.nextSibling;if(v?.matches?.('form')){v.remove();return}const f=$(`<form class="mf"><textarea maxlength="900" rows="3" aria-label="${L('quepasa')}"></textarea><button class="big">${L('enviar')}</button></form>`);f.onsubmit=q=>{q.preventDefault();const t=f.firstChild.value.trim();if(!t)return;comenta({xogo:'musica',texto:('['+S.nome+'] '+t).slice(0,1000),xogadores:1,rtt:null,directo:null});f.innerHTML='<p></p>';f.firstChild.textContent=L('recibido');setTimeout(()=>f.remove(),1600)};e.after(f);f.firstChild.focus()};l.append(e)}}};
 iv=setInterval(()=>{MUSI.soa(on,1,1);app.querySelectorAll('.pl').forEach(b=>{const s=b.dataset.i==on;b.classList.toggle('on',s);b.classList.toggle('es',s&&!MUSI.s)})},100);redo=d;d()}
document.addEventListener('visibilitychange',()=>{if(!AU.c)return;document.hidden?AU.c.suspend?.():AU.c.resume?.()});
Object.assign(T,{mu_tit:['Música','Música','Musika','Música','Music'],mu_x:['Toca un tema para escoitalo. Co lapis podes contar que che parece','Toca un tema per escoltar-lo. Amb el llapis pots dir què et sembla','Ukitu gai bat entzuteko. Arkatzarekin esan zer iruditzen zaizun','Toca un tema para escucharlo. Con el lápiz puedes contar qué te parece','Tap a tune to hear it. Use the pencil to tell us what you think'],
 mu_menu:['Sala de espera','Sala d’espera','Itxarongela','Sala de espera','Lobby'],mu_entre:['Entre xogo e xogo','Entre joc i joc','Joko artean','Entre juego y juego','Between games'],mu_festa:['Festa','Festa','Jaia','Fiesta','Party'],mu_carreira:['Carreira','Cursa','Lasterketa','Carrera','Race'],mu_tension:['Tensión','Tensió','Tentsioa','Tensión','Tension'],mu_punteria:['Puntería e pulso','Punteria i pols','Punteria eta pultsua','Puntería y pulso','Aim and steady hand'],mu_enxeno:['Cabeza','Cap','Burua','Cabeza','Brainy'],mu_misterio:['Misterio','Misteri','Misterioa','Misterio','Mystery'],mu_final:['Gran final','Gran final','Azken handia','Gran final','Grand finale']});
