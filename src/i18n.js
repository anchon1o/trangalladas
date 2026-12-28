/* ===== TEXTOS (gl por defecto, ca, eu, es) ===== */
const LANGS=['gl','ca','eu','es'];
const T={
 lema:['Minixogos absurdos para a tele, co móbil de mando','Minijocs absurds per a la tele, amb el mòbil de comandament','Telebistarako minijoko zoroak, mugikorra aginte','Minijuegos absurdos para la tele, con el móvil de mando'],
 tele:['Esta é a tele','Aquesta és la tele','Hau telebista da','Esta es la tele'],
 mando:['Este é o meu mando','Aquest és el meu comandament','Hau nire agintea da','Este es mi mando'],
 so:['Probar só aquí','Provar-ho sol aquí','Bakarrik probatu hemen','Probar solo aquí'],
 codigo:['Código da sala','Codi de la sala','Gelaren kodea','Código de la sala'],
 nome:['O teu nome','El teu nom','Zure izena','Tu nombre'],
 entrar:['Entrar','Entra','Sartu','Entrar'],
 volver:['Volver','Torna','Itzuli','Volver'],
 escanea:['Escanea co móbil ou entra en','Escaneja amb el mòbil o entra a','Eskaneatu mugikorrarekin edo sartu hemen:','Escanea con el móvil o entra en'],
 abre:['Abre esta páxina no móbil e escribe o código','Obre aquesta pàgina al mòbil i escriu el codi','Ireki orri hau mugikorrean eta idatzi kodea','Abre esta página en el móvil y escribe el código'],
 esperan:['Agardando xogadores…','Esperant jugadors…','Jokalarien zain…','Esperando jugadores…'],
 bot:['Engadir robot','Afegeix robot','Gehitu robota','Añadir robot'],
 rondas:['Rondas','Rondes','Txandak','Rondas'],
 comezar:['Comezar','Comença','Hasi','Empezar'],
 faltan:['Fan falta 2 xogadores como mínimo','Calen 2 jugadors com a mínim','Gutxienez 2 jokalari behar dira','Hacen falta 2 jugadores como mínimo'],
 manda:['Comeza a partida desde o teu móbil','Comença la partida des del teu mòbil','Hasi partida zure mugikorretik','Empieza la partida desde tu móvil'],
 oteu:['Es ti! Mira a tele','Ets tu! Mira la tele','Zu zara! Begiratu telebista','¡Eres tú! Mira la tele'],
 cambia:['Toca para cambiar','Toca per canviar','Ukitu aldatzeko','Toca para cambiar'],
 ronda:['Ronda','Ronda','Txanda','Ronda'],
 dobre:['Puntos dobres!','Punts dobles!','Puntu bikoitzak!','¡Puntos dobles!'],
 vert:['Móbil en vertical','Mòbil en vertical','Mugikorra zutik','Móvil en vertical'],
 horiz:['Xira o móbil: en horizontal','Gira el mòbil: en horitzontal','Biratu mugikorra: etzanda','Gira el móvil: en horizontal'],
 listo:['Proba o mando e di que estás','Prova el comandament i digues que hi ets','Probatu agintea eta esan prest zaudela','Prueba el mando y di que estás'],
 estou:['Listo!','A punt!','Prest!','¡Listo!'],
 agarda:['Agarda polos demais','Espera els altres','Itxaron besteei','Espera a los demás'],
 miras:['Agora miras. Xa che toca!','Ara mires. Ja et tocarà!','Orain begira. Helduko zaizu txanda!','Ahora miras. ¡Ya te toca!'],
 quenda:['Quenda','Torn','Saioa','Tanda'],
 dalle:['Dálle!','Vinga!','Ekin!','¡Dale!'],
 tempo:['Tempo!','Temps!','Denbora!','¡Tiempo!'],
 clasif:['Clasificación','Classificació','Sailkapena','Clasificación'],
 gana:['Gaña','Guanya','Irabazlea:','Gana'],
 outra:['Outra partida','Una altra partida','Beste partida bat','Otra partida'],
 saltar:['Saltar este xogo','Salta aquest joc','Saltatu joko hau','Saltar este juego'],
 pts:['puntos','punts','puntu','puntos'],
 conecta:['Conectando…','Connectant…','Konektatzen…','Conectando…'],
 nonsala:['Non atopo esa sala. Está a tele acesa?','No trobo aquesta sala. És oberta la tele?','Ez dut gela hori aurkitzen. Piztuta al dago telebista?','No encuentro esa sala. ¿Está la tele abierta?'],
 chea:['A sala está chea (16)','La sala és plena (16)','Gela beteta dago (16)','La sala está llena (16)'],
 fora:['Fóra!','Fora!','Kanpora!','¡Fuera!'],
 enequipos:['Por equipos','Per equips','Taldeka','Por equipos'],
 todos:['Todos á vez','Tots alhora','Denok batera','Todos a la vez'],
 sinrede:['Sen conexión coa sala. Reintentando…','Sense connexió amb la sala. Reintentant…','Gelarekin konexiorik ez. Berriro saiatzen…','Sin conexión con la sala. Reintentando…'],
 volta:['Volta','Volta','Itzulia','Vuelta'],seguinte:['rematada','acabada','amaituta','terminada'],calibra:['Axustar o retardo entre todos','Ajusta el retard entre tots','Doitu atzerapena denon artean','Ajustar el retardo entre todos'],calmira:['Todos a unha: toca cando a bóla bote','Tots alhora: toca quan la bola boti','Denok batera: ukitu bolak lurra jotzean','Todos a la vez: toca cuando la bola bote'],calfeito:['Tele axustada!','Tele ajustada!','Telebista doituta!','¡Tele ajustada!'],caltoca:['Toca ao botar!','Toca al bot!','Ukitu botean!','¡Toca al botar!'],
 gustou:['Gustouche este xogo?','T’ha agradat aquest joc?','Gustatu zaizu joko hau?','¿Te ha gustado este juego?'],grazas:['Grazas! Por que?','Gràcies! Per què?','Eskerrik asko! Zergatik?','¡Gracias! ¿Por qué?'],m_retardo:['Vai con retardo','Va amb retard','Atzerapenarekin doa','Va con retraso'],m_control:['O control vai mal','El control va malament','Kontrola gaizki dabil','El control va mal'],contar:['Contar que falla','Explica què falla','Kontatu zer dabilen gaizki','Contar qué falla'],outro:['Outro motivo','Un altre motiu','Beste arrazoi bat','Otro motivo'],mostra:['Así se xoga','Així es juga','Honela jokatzen da','Así se juega'],come_mov:['Agárrao ben: conta o movemento','Agafa’l bé: compta el moviment','Ondo eutsi: mugimenduak balio du','Agárralo bien: cuenta el movimiento'],come_mic:['Achégao á boca: conta a voz','Acosta-te’l a la boca: compta la veu','Hurbildu ahora: ahotsak balio du','Acércalo a la boca: cuenta la voz'],comose:['O dedo fai o que ves arriba','El dit fa el que veus a dalt','Hatzak goian ikusten duzuna egiten du','El dedo hace lo que ves arriba'],elixir:['Elixir xogos','Tria jocs','Aukeratu jokoak','Elegir juegos'],elixidos:['Xogos elixidos','Jocs triats','Aukeratutakoak','Juegos elegidos'],encher:['Encher ao chou','Omple a l’atzar','Bete zoriz','Rellenar al azar'],aochou:['ao chou','a l’atzar','zoriz','al azar'],baleirar:['Baleirar','Buida','Hustu','Vaciar'],feito:['Feito','Fet','Eginda','Hecho'],t2_rap:['Rapidez','Rapidesa','Abiadura','Rapidez'],t2_ref:['Reflexos','Reflexos','Erreflexuak','Reflejos'],t2_pun:['Puntería e pulso','Punteria i pols','Zehaztasuna','Puntería y pulso'],t2_mov:['Moverse','Moure’s','Mugitzea','Moverse'],t2_sal:['Aguantar vivo','Aguantar viu','Bizirik eustea','Aguantar vivo'],t2_cab:['Memoria e lóxica','Memòria i lògica','Memoria eta logika','Memoria y lógica'],t2_oll:['Vista','Vista','Begia','Vista'],t2_oid:['Oído','Oïda','Belarria','Oído'],t2_sor:['Sorte','Sort','Zortea','Suerte'],t2_dep:['Deportes','Esports','Kirolak','Deportes'],t2_mob:['Móbil na man','Mòbil a la mà','Mugikorra eskuan','Móvil en la mano'],sen_mov:['Ao tocar listo, o móbil pode pedir permiso para notar o movemento. Se non, xógase co dedo.','En tocar llest, el mòbil pot demanar permís per notar el moviment. Si no, es juga amb el dit.','Prest ukitzean, mugikorrak mugimendurako baimena eska dezake. Bestela, hatzarekin jokatzen da.','Al tocar listo, el móvil puede pedir permiso para notar el movimiento. Si no, se juega con el dedo.'],sen_mic:['Ao tocar listo, o móbil pide permiso para o micro. Se non, xógase co dedo. O son non sae do teu móbil.','En tocar llest, el mòbil demana permís per al micro. Si no, es juga amb el dit. El so no surt del teu mòbil.','Prest ukitzean, mugikorrak mikrofonorako baimena eskatzen du. Bestela, hatzarekin jokatzen da. Soinua ez da zure mugikorretik ateratzen.','Al tocar listo, el móvil pide permiso para el micro. Si no, se juega con el dedo. El sonido no sale de tu móvil.'],t2_fes:['Festas','Festes','Festak','Fiestas'],t2_equ:['Equipos','Equips','Taldeak','Equipos'],quexogo:['En que xogo?','En quin joc?','Zein jokotan?','¿En qué juego?'],quepasa:['Que pasou?','Què ha passat?','Zer gertatu da?','¿Qué ha pasado?'],enviar:['Enviar','Envia','Bidali','Enviar'],recibido:['Recibido, grazas!','Rebut, gràcies!','Jasota, eskerrik asko!','¡Recibido, gracias!'],con2:['Boa conexión','Bona connexió','Konexio ona','Buena conexión'],con1:['Conexión regular','Connexió regular','Konexio erdipurdikoa','Conexión regular'],con0:['Conexión lenta: usa a wifi da tele','Connexió lenta: fes servir la wifi de la tele','Konexio motela: erabili telebistaren wifia','Conexión lenta: usa el wifi de la tele'],mais_:['Máis!','Més!','Gehiago!','¡Más!'],menos_:['Amodo!','A poc a poc!','Poliki!','¡Despacio!'],t_xeo:['Xeado','Glaçat','Izoztuta','Helado'],t_frio:['Frío','Fred','Hotz','Frío'],t_morno:['Morno','Tebi','Epel','Templado'],t_quente:['Quente','Calent','Bero','Caliente'],t_queima:['Queima!','Crema!','Erretzen!','¡Quema!'],m_longo:['Longo','Llarg','Luzea','Largo'],m_curto:['Curto','Curt','Laburra','Corto'],m_dificil:['Difícil','Difícil','Zaila','Difícil'],m_facil:['Fácil','Fàcil','Erraza','Fácil'],m_lioso:['Non se entende','No s’entén','Ez da ulertzen','No se entiende'],m_rapido:['Moi rápido','Massa ràpid','Azkarregia','Muy rápido'],
 valora:['Valoracións dos xogos','Valoracions dels jocs','Jokoen balorazioak','Valoraciones de los juegos'],senvotos:['Aínda non hai votos','Encara no hi ha vots','Oraindik ez dago botorik','Todavía no hay votos'],
 move:['Move','Mou','Mugitu','Mueve'],
 maisp:['O máis pesado?','El més pesat?','Astunena?','¿El más pesado?'],menosp:['O máis lixeiro?','El més lleuger?','Arinena?','¿El más ligero?'],
 sitio:['No seu sitio','Al seu lloc','Bere lekuan','En su sitio'],corsi:['Está, noutro sitio','Hi és, en un altre lloc','Badago, beste leku batean','Está, en otro sitio'],nonesta:['Non está','No hi és','Ez dago','No está'],
 mandoq:['Mando ou teclado? Preme un botón','Comandament o teclat? Prem un botó','Agintea edo teklatua? Sakatu botoi bat','¿Mando o teclado? Pulsa un botón'],
 menul:['← → personaxe    ↑ robot    ↓ rondas    Start ou Enter: comezar','← → personatge    ↑ robot    ↓ rondes    Start o Enter: comença','← → pertsonaia    ↑ robota    ↓ txandak    Start edo Enter: hasi','← → personaje    ↑ robot    ↓ rondas    Start o Enter: empezar'],
 menur:['Comeza a partida cos botóns de abaixo','Comença la partida amb els botons de sota','Hasi partida beheko botoiekin','Empieza la partida con los botones de abajo'],
 prem:['Preme un botón para dicir que estás','Prem un botó per dir que hi ets','Sakatu botoi bat prest zaudela esateko','Pulsa un botón para decir que estás'],
 rataz:['Apunta co rato á zona e fai clic','Apunta amb el ratolí a la zona i fes clic','Apuntatu saguarekin eta egin klik','Apunta con el ratón a la zona y haz clic'],
 calibra2:['Axustar retardo','Ajusta el retard','Doitu atzerapena','Ajustar retardo'],
 quitar:['Quitar','Treu','Kendu','Quitar'],espazo:['Espazo','Espai','Zuriunea','Espacio'],
 d_phone:['Móbil','Mòbil','Mugikorra','Móvil'],d_pad:['Mando','Comandament','Agintea','Mando'],d_k1:['Teclado: letras','Teclat: lletres','Teklatua: letrak','Teclado: letras'],d_k2:['Teclado: frechas','Teclat: fletxes','Teklatua: geziak','Teclado: flechas'],d_mouse:['Rato','Ratolí','Sagua','Ratón'],
 n_pad:['Mando','Mando','Agintea','Mando'],n_k:['Teclado','Teclat','Teklatua','Teclado'],n_m:['Rato','Ratolí','Sagua','Ratón'],
 mira:['Mira a tele','Mira la tele','Begiratu telebista','Mira la tele'],
};
/* nome e instrución de cada xogo */
const TG={
 gaita:[['Incha a gaita','Toca coma un tolo ata que estoupe'],['Infla la gaita','Toca com un boig fins que esclati'],['Puztu gaita','Ukitu zoro moduan lehertu arte'],['Infla la gaita','Toca como un loco hasta que reviente']],
 carreira:[['Que vén a onda!','Un pé, o outro pé, un pé… Corre!'],['Que ve l’onada!','Un peu, l’altre peu, un peu… Corre!'],['Badator olatua!','Oin bat, bestea, oin bat… Korrika!'],['¡Que viene la ola!','Un pie, el otro pie, un pie… ¡Corre!']],
 pementos:[['Uns pican e outros non','Come rápido os verdes. Os que botan fume, nin tocalos!'],['Uns piquen i altres no','Menja de pressa els verds. Els que fumegen, ni tocar-los!'],['Batzuek min, besteek ez','Jan azkar berdeak. Kea dariena, ukitu ere ez!'],['Unos pican y otros no','Come rápido los verdes. Los que echan humo, ¡ni tocarlos!']],
 pinchos:[['Monta o pincho','Toca a cor da seguinte peza. Se fallas, paras'],['Munta la broqueta','Toca el color de la peça següent. Si falles, t’atures'],['Osatu pintxoa','Ukitu hurrengo piezaren kolorea. Huts eginez gero, geldi'],['Monta el pincho','Toca el color de la siguiente pieza. Si fallas, te paras']],
 garda:[['O garda tolo','Desliza cara a onde indica. En vermello, ao revés!'],['El guàrdia boig','Llisca cap on indica. En vermell, al revés!'],['Udaltzain zoroa','Irristatu berak dioen aldera. Gorriz, alderantziz!'],['El guardia loco','Desliza hacia donde indica. En rojo, ¡al revés!']],
 crono:[['Reloxo na cabeza','Para o reloxo no tempo xusto… sen velo'],['Rellotge al cap','Atura el rellotge al temps just… sense veure’l'],['Erlojua buruan','Gelditu erlojua une zehatzean… ikusi gabe'],['Reloj en la cabeza','Para el reloj en el tiempo justo… sin verlo']],
 cunca:[['Énchea ata a raia','Mantén para botar caldo, a chorriños se queres. Que non pase da raia!'],['Omple’l fins a la ratlla','Mantén per abocar brou, a poc a poc si vols. Que no passi de la ratlla!'],['Bete marraraino','Eduki sakatuta salda botatzeko, nahi baduzu pixkanaka. Ez pasatu marra!'],['Llénala hasta la raya','Mantén para echar caldo, a chorritos si quieres. ¡Que no pase de la raya!']],
 corda:[['As vacas da comba','Salta cando a corda che chegue aos pés. Cada vez máis rápido'],['Les vaques de la corda','Salta quan la corda t’arribi als peus. Cada cop més ràpid'],['Behien sokasaltoa','Egin salto soka oinetara iristean. Gero eta azkarrago'],['Las vacas de la comba','Salta cuando la cuerda te llegue a los pies. Cada vez más rápido']],
 vacas:[['Cantas vacas?','Tres rabaños. En cada un, conta de cero só as vacas'],['Quantes vaques?','Tres ramats. A cada un, compta de zero només les vaques'],['Zenbat behi?','Hiru artalde. Bakoitzean, zenbatu zerotik behiak bakarrik'],['¿Cuántas vacas?','Tres rebaños. En cada uno, cuenta de cero solo las vacas']],
 memoria:[['Repite a cantiga','Mira a orde das cores e repítea'],['Repeteix la tonada','Mira l’ordre dels colors i repeteix-lo'],['Errepikatu doinua','Begiratu koloreen ordena eta errepikatu'],['Repite la canción','Mira el orden de los colores y repítelo']],
 cesta:[['Choven castañas','Arrastra para moverte e TOCA a pantalla para saltar. Quen salta, colle só!'],['Plouen castanyes','Arrossega per moure’t i TOCA la pantalla per saltar. Qui salta, s’ho queda tot!'],['Gaztaina euria','Arrastatu mugitzeko eta UKITU pantaila salto egiteko. Salto egiten duenak bakarrik hartzen du!'],['Llueven castañas','Arrastra para moverte y TOCA la pantalla para saltar. ¡Quien salta se la lleva solo!']],
 sumo:[['Todos fóra do prato','Arrastra para moverte e bota os demais'],['Tots fora del plat','Arrossega per moure’t i fes fora els altres'],['Denak platetik kanpo','Arrastatu mugitzeko eta bota besteak'],['Todos fuera del plato','Arrastra para moverte y echa a los demás']],
 tira:[['Tira da corda','Dous equipos. Toca rápido e tirade xuntos'],['Estira la corda','Dos equips. Toca ràpid i estireu junts'],['Sokatira','Bi talde. Ukitu azkar eta tira elkarrekin'],['Tira de la cuerda','Dos equipos. Toca rápido y tirad juntos']],
 avoa:[['Que mira a avoa!','Mantén para achegarte ás filloas. Solta cando mire!'],['Que mira l’àvia!','Mantén premut per acostar-te als crespells. Deixa anar quan miri!'],['Amona begira dago!','Eduki sakatuta filloetara hurbiltzeko. Askatu begiratzean!'],['¡Que mira la abuela!','Mantén para acercarte a las filloas. ¡Suelta cuando mire!']],
};
/* etiquetas dos botóns do mando */
const TB={
 incha:['Incha!','Infla!','Puztu!','¡Infla!'],esq:['Esquerdo','Esquerre','Ezkerra','Izquierdo'],der:['Dereito','Dret','Eskuina','Derecho'],
 nam:['Ñam!','Nyam!','Nyam!','¡Ñam!'],para:['Para!','Atura!','Gelditu!','¡Para!'],bota:['Mantén','Mantén','Eutsi','Mantén'],anda:['Mantén: andas','Mantén: camines','Eutsi: ibili','Mantén: andas'],
 salta:['Salta!','Salta!','Salto!','¡Salta!'],tira:['Tira!','Estira!','Tira!','¡Tira!'],vaca:['Unha vaca','Una vaca','Behi bat','Una vaca'],menos:['Menos','Menys','Kendu','Menos'],
 desl:['Desliza o dedo','Llisca el dit','Irristatu hatza','Desliza el dedo'],arr:['Arrastra','Arrossega','Arrastatu','Arrastra'],dll:['De lado a lado','D’un costat a l’altre','Alde batetik bestera','De lado a lado'],
 v:['Vermello','Vermell','Gorria','Rojo'],a:['Azul','Blau','Urdina','Azul'],m:['Amarelo','Groc','Horia','Amarillo'],e:['Verde','Verd','Berdea','Verde'],
};
let LG=0;try{const l=localStorage.getItem('tg-l');if(l&&LANGS.includes(l))LG=LANGS.indexOf(l)}catch{}
/* nome de cada personaxe, na orde de CH; é tamén o nome dos robots */
const NCH=[['Pemento','Pebrot','Piperra','Pimiento'],['Centola','Cranca','Txangurroa','Centollo'],['Mexillón','Musclo','Muskuilua','Mejillón'],['Tetilla','Tetilla','Tetilla','Tetilla'],['Polbo','Pop','Olagarroa','Pulpo'],['Percebe','Percebe','Lanperna','Percebe'],['Cebola','Ceba','Tipula','Cebolla'],['Castaña','Castanya','Gaztaina','Castaña'],['Cabaza','Carabassa','Kalabaza','Calabaza'],['Allo','All','Baratxuria','Ajo'],['Sardiña','Sardina','Sardina','Sardina'],['Pera','Pera','Madaria','Pera'],['Cogomelo','Bolet','Perretxikoa','Champiñón'],['Remolacha','Remolatxa','Erremolatxa','Remolacha'],['Lagostino','Llagostí','Otarrainxka','Langostino'],['Repolo','Col','Aza','Repollo'],['Vieira','Petxina','Bieira','Vieira'],['Ourizo','Eriçó','Itsas trikua','Erizo'],['Millo','Panotxa','Artaburua','Mazorca'],['Ovo frito','Ou ferrat','Arrautza','Huevo frito'],['Chourizo','Xoriço','Txorizoa','Chorizo'],['Empanada','Empanada','Enpanada','Empanada'],['Navalla','Navalla','Datil-maskorra','Navaja'],['Amorodo','Maduixa','Marrubia','Fresa']];
/* os avisos veñen da tele no idioma da tele; o móbil pásaos ao seu */
let TRL;const TRS=(s,de)=>{if(de==null||de==LG)return s;TRL||(TRL=[...Object.values(T),...Object.values(TB)].filter(a=>Array.isArray(a)&&a.length==4&&a.every(x=>typeof x=='string'&&x.trim())));const b=TRL.filter(a=>s===a[de]||s.startsWith(a[de]+' ')).sort((x,y)=>y[de].length-x[de].length)[0];return b?b[LG]+s.slice(b[de].length):s};
/* sen escoller nada, un móbil en galego, catalán ou éuscaro usa o seu idioma; o resto segue o da tele */
let AL=0;const autol=()=>{try{if(localStorage.getItem('tg-l'))return}catch{}const i=LANGS.indexOf((navigator.language||'').slice(0,2).toLowerCase());if(i>=0&&LANGS[i]!='es'){LG=i;AL=1;document.documentElement.lang=LANGS[i]}};
const L=k=>T[k][LG], LGt=(g,j)=>TG[g][LG][j], LB=k=>TB[k]?TB[k][LG]:k;
