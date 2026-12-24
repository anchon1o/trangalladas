const VT=['lioso','control','retardo','dificil','facil','rapido','longo','curto'];
/* ===== TELE ===== motor: sala, roldas, quendas, puntos */
/* Puntos da rolda, segundo o posto e canta xente xoga: arriba hai saltos grandes e abaixo vaise dun en un ata o 0 do último */
const TAB={1:[10],2:[10,0],3:[10,5,0],4:[12,7,3,0],5:[10,8,4,1,0],6:[10,8,5,2,1,0],7:[10,8,6,3,2,1,0],8:[10,8,6,4,3,2,1,0]};
/* empates: os que empatan levan o mesmo; se empatan no fondo, 0. N é canta xente hai na partida: nas quendas de 4 dunha partida de 5 ou máis, gañar vale 10 coma no resto */
const PTS=(pos,n,ult,N)=>ult&&pos>1?0:min(N>4?10:12,TAB[clamp(n,1,8)][pos-1]);
/* xogos de aporrear botóns · avisos negativos */
const APO=k=>['mash','alt'].includes(G[k].ctl.k),BAD=f=>f.c=='#ffe14a'||/^[−…]/.test(f.s);
const SIN=r=>r<80?2:r<180?1:0;
class Host{
 constructor(cv,ui,o={}){this.cv=cv;this.c=cv.getContext('2d');this.ui=ui;this.o=o;this.P=new Map;this.st='lobby';this.nr=10;this.lag=clamp(+(ls('tg-lag')??.09));const Q=(ls('tg-q')||'').split('|');if(Q[1]==new Date().toDateString())LOW=this.ql=+Q[0]||0;this.t0=now();this.tt=now();this.parts=[];this.tr=0;this.bag=[];this.tc={};this.ap=0;this.pl=[];this.qe=[];this.code=o.code||'SOLO';this.seq=1;
  this.on=this.on.bind(this);this.frame=this.frame.bind(this);this.last=now();requestAnimationFrame(this.frame)}
 list(){return[...this.P.values()].sort((a,b)=>a.ord-b.ord)}
 to(pid,m){if(!this.locs?.to(pid,m))this.net.to(pid,m)}
 live(){return this.list().filter(p=>p.bot||p.conn)}
 set(st){this.st=st;this.tt=now();this.push()}
 lead(){return this.list().find(p=>!p.bot&&p.conn)}
 add(pid,name,ch,bot){const used=new Set(this.list().map(p=>p.ch));if(this.P.size>=8)return null;if(!(ch>=0&&ch<CH.length)||used.has(ch))ch=this.libre(used);
  const p={pid,name:String(name||'?').replace(/[\u0000-\u001f]/g,'').slice(0,12)||'?',ch,bot,conn:1,seen:now(),score:0,ord:this.ord=(this.ord||0)+1,sk:rnd(.82,1.08),f:{},old:0,born:now()};this.P.set(pid,p);AU.fx('pop');this.push();return p}
 /* un personaxe libre que non se confunda coas cores que xa hai */
 libre(used){const f=i=>[1,3,5].map(j=>parseInt(CH[i].col.slice(j,j+2),16)),D=(a,b)=>{const x=f(a),y=f(b),m=(x[0]+y[0])/2,[r,g,z]=x.map((v,i)=>v-y[i]);return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*z*z)},C=shuffle(CH.map((_,i)=>i)).filter(i=>!used.has(i)).map(i=>[i,min(999,...[...used].map(u=>D(i,u)))]).sort((a,b)=>b[1]-a[1]);return(C.find((c,k)=>Math.random()<.4&&c[1]>150)||C[0])[0]}
 addBot(){const p=this.add('b'+Math.random().toString(36).slice(2,7),'',-1,true);if(p)p.name=NCH[p.ch][LG];return p}
 on(pid,m){if(!m||typeof m!='object')return;let p=this.P.get(pid);
  if(m.a=='hi'){if(p&&+m.d)p.df=clamp(+m.d,-.15,.15);if(!p){if(this.P.size>=8){const b=this.st=='lobby'&&this.list().reverse().find(q=>q.bot);if(b)this.P.delete(b.pid);else return this.to(pid,{a:'full'})}p=this.add(pid,m.n,m.c)}if(!p)return;if(+m.d)p.df=clamp(+m.d,-.15,.15);p.conn=1;p.seen=now();p.sent=-1;if(m.n)p.name=String(m.n).slice(0,12);this.push();return}
  if(!p){if(m.a=='ping')this.net.to(pid,{a:'who'});return}
  if([0,1,2,3].includes(m.l)&&(m.a=='hi'||m.a=='ping'))p.lg=m.l;p.seen=now();if(!p.conn){p.conn=1;this.push()}
  if(m.a=='ping'){if(+m.r>0){p.rt=min(5000,+m.r);p.dc=m.d}this.net.to(pid,{a:'pong',t:m.t,h:now()});if(m.q!==p.ls)this.net.to(pid,p.lm)}
  else if(m.a=='bye'){if(this.st=='lobby'){this.P.delete(pid)}else p.conn=0;this.push()}
  else if(m.a=='ch'&&this.st=='lobby'){const u=new Set(this.list().map(q=>q.ch));let c=p.ch;do c=(c+1)%CH.length;while(u.has(c));p.ch=c;this.push()}
  else if(m.a=='rdy'&&this.st=='rul'&&p===this.sp){if(!this.ws)this.ws=now()}
  else if(m.a=='rdy'&&this.st=='intro'){p.rdy=1;AU.fx('tap');this.push()}
  else if(m.a=='vt'&&(m.v===1||m.v===-1)&&m.g&&m.g!=this.vk){const k=m.g+'|'+pid;if(this.xg?.has(m.g)&&this.o.vote&&!this.vd.has(k)){this.vd.add(k);this.o.vote([{xogo:m.g,voto:m.v,motivo:null,xogadores:clamp(this.live().length,1,8),rtt:p.rt?Math.round(p.rt):null}])}}
  else if(m.a=='es'){p.es=m.v?p.es||now():0;this.push()}
  else if(m.a=='vt'&&(m.v===1||m.v===-1)&&['res','board'].includes(this.st)&&this.vk){this.vtt=now();const o=this.vo_.get(pid)||{};o.v=m.v;if(VT.includes(m.t))o.t=m.t;o.r=p.rt;this.vo_.set(pid,o)}
  else if(m.a=='co'&&TG[m.g]&&typeof m.c=='string'&&m.c.trim()&&(p.nc=(p.nc||0)+1)<=30)this.o.com?.({xogo:m.g,texto:m.c.trim().slice(0,200),xogadores:clamp(this.live().length,1,8),rtt:p.rt?Math.round(p.rt):null,directo:p.dc==null?null:!!p.dc})
  else if(m.a=='cal'&&this.st=='cal'&&+m.t&&!this.cd){const d=((m.t-this.tt)%.9+.9)%.9,a=this.cl.get(p)||[];if(a.length<8){a.push(d>.6?d-.9:d);this.cl.set(p,a);AU.fx('tap');if(a.length==8&&!this.cf)this.cf=now()}}
  else if(m.a=='cmd'&&p===this.lead())this.cmd(m.c,m.v);
  else if(m.a=='in'&&this.st=='play'&&this.g&&!this.g.over){const q=this.g.P.find(q=>q.pl===p);if(q&&!(m.s&&m.s<(q.ms||0))){if(m.s)q.ms=m.s;const ti=(+m.t?m.t-this.gs:this.g.t)-this.g.lag-(this.o.solo?0:p.df||0);this.mod.input(this.g,q,{...m,ti:clamp(ti,this.g.t-.7,this.g.t+.02)})}}}
 cmd(c,v){if(c=='nr'&&[5,10,20].includes(v)&&this.st=='lobby'){this.nr=v;this.pl=this.pl.slice(0,v);this.push()}
  if(c=='pl'&&this.st=='lobby'&&Array.isArray(v)){this.pl=[...new Set(v)].filter(k=>typeof k=='string'&&Object.hasOwn(G,k)).slice(0,20);if(this.pl.length>this.nr)this.nr=this.pl.length;this.push()}
  if(c=='bot'&&this.st=='lobby')this.addBot();if(c=='nobot'&&this.st=='lobby'){const b=this.list().reverse().find(p=>p.bot);if(b)this.P.delete(b.pid);this.push()}
  if(c=='start'&&(this.st=='lobby'||this.st=='final')&&this.live().length>=2)this.start();
  if(c=='cal'&&this.st=='lobby'){this.cl=new Map;this.cd=this.cf=0;this.set('cal')}if(c=='uncal'&&this.st=='cal')this.set('lobby');
  if(c=='segue')this.nes=1;if(c=='lobby'&&this.st=='final')this.set('lobby');
  if(c=='skip'&&['rul','intro','count','play','vol'].includes(this.st)){this.g=null;this.heats=[];this.rd--;this.next()}}
 /* axuste do retardo: o da tele é o do medio de todos; o que se aparte cadaquén queda gardado no seu móbil */
 calfin(){const R=[...this.cl].filter(([,a])=>a.length>=8).map(([p,a])=>{const s=a.slice(2).sort((x,y)=>x-y);return[p,s[s.length>>1]]});const o=R.map(r=>r[1]).sort((a,b)=>a-b);this.lag=clamp((o[(o.length-1)>>1]+o[o.length>>1])/2,0,.4);ls('tg-lag',this.lag.toFixed(3));for(const[p,v]of R){p.df=clamp(v-this.lag,-.15,.15);p.cms=clamp(v,0,.5);this.to(p.pid,{a:'df',v:+p.df.toFixed(3)})}this.cd=now();AU.fx('win')}
 start(){this.list().forEach(p=>{if(!p.bot&&!p.conn)this.P.delete(p.pid);p.score=0});this.rd=0;this.tc={};this.ap=0;this.qe=[...this.pl];this.pl=[];this.next()}
 fits(k,n){const m=G[k];return n>=(m.min||2)&&(!m.even||n%2==0)&&!(m.ctl.k=='duo'&&this.list().some(p=>p.loc=='mouse'))&&!(k=='telefono'&&this.list().some(p=>p.loc&&p.loc!='k1'&&p.loc!='mouse'))}
 next(){this.votes();const n=this.live().length;if(n<2)return this.set('lobby');if(this.rd>=this.nr)return this.fin();this.rd++;
  let mn=0;while(this.qe.length&&!mn){const k=this.qe.shift();if(this.fits(k,n))mn=k}const ok=k=>this.fits(k,n)&&!this.qe.includes(k);const hs=this.hs_||(this.hs_=[]);if(this.bag.filter(ok).length<50){const B=new Set(this.bag),R=new Set(hs.slice(-60));this.bag=[...this.bag,...shuffle(GK).filter(k=>!B.has(k)&&!R.has(k))]}if(!this.bag.some(ok))this.bag=shuffle(GK).filter(k=>k!=this.gk);if(mn)this.bag=this.bag.filter(k=>k!=mn);/* reparto: primeiro os tipos que menos saíron, sen repetir control seguido e con poucos de aporrear */
  const pe=k=>(this.tc[TIPOS[k][0]]||0)*2+(G[k].ctl.k==this.lk?1.5:0)+(APO(k)&&this.ap>=max(1,this.nr/5)?6:0)+Math.random()*.9;let i=-1,bp=1e9;this.bag.forEach((k,j)=>{if(!ok(k))return;const v=pe(k);if(v<bp){bp=v;i=j}});
  this.gk=this.o.force||mn||this.bag.splice(max(0,i),1)[0];hs.push(this.gk);this.mod=G[this.gk];(this.xg||(this.xg=new Set)).add(this.gk);for(const k of[...(this.vd||(this.vd=new Set))])if(k.startsWith(this.gk+'|'))this.vd.delete(k);this.tc[TIPOS[this.gk][0]]=(this.tc[TIPOS[this.gk][0]]||0)+1;if(APO(this.gk))this.ap++;const mx=this.mod.max||8,P=shuffle(this.live()),h=Math.ceil(P.length/mx);this.heats=Array.from({length:h},(_,q)=>P.filter((_,j)=>j%h==q));this.nh=h;this.hi=0;this.gain=new Map;this.lk=this.mod.ctl.k;if(!this.tb?.length)this.tb=shuffle([0,1,2,3,4]).filter(i=>i!=AU.tn);AU.tune(this.tb.pop());this.sp=null;if(mn&&!this.o.force){this.g=null;this.list().forEach(p=>{p.rdy=0;p.f={}});this.heat()}else this.wheel(n)}
 wheel(n){const o=shuffle(GK.filter(k=>k!=this.gk&&this.fits(k,n))).slice(0,11);this.wi=rint(0,o.length);o.splice(this.wi,0,this.gk);this.wh=o;const P=this.live(),m=min(...P.map(p=>p.score));this.sp=pick(P.filter(p=>p.score==m));this.list().forEach(p=>{p.rdy=0;p.f={}});this.g=null;this.ws=0;this.wk=0;this.set('rul')}
 heat(){this.grp=this.heats.shift();this.hi++;this.list().forEach(p=>{p.rdy=p.bot;p.f={}});this.dem=this.demo(this.gk);this.set('intro')}
 begin(vo=1,acc=new Map){const P=this.grp.filter(p=>this.P.has(p.pid)),h=this;const g=this.g={P:P.map((pl,i)=>({pl,i,ch:pl.ch,col:CH[pl.ch].col,sk:pl.sk,score:0})),n:P.length,t:0,T:this.mod.T,vo,acc,lag:this.o.solo?.02:this.lag,
   sfx:k=>AU.fx(k),note:(f,d)=>AU.note(f,d),shake:v=>h.tr=min(1,h.tr+v*.6),conf:(x,y,c,n)=>h.conf(x,y,c,n),buzz:p=>{if(!p.pl.bot)h.to(p.pl.pid,{a:'bz'})},pad:(p,f)=>{Object.assign(p.pl.f,f);h.push()},end:()=>{if(!g.over){g.over=1;g.et=now()}}};
  this.mod.init(g);this.set('count')}
 /* xogos curtos de eliminación: varias voltas e súmanse os postos */
 volta(){const g=this.g;for(const p of g.P)g.acc.set(p.pl,(g.acc.get(p.pl)||0)+g.n-1-g.P.filter(q=>q.score>p.score+1e-6).length);this.vr=[...g.P].sort((a,b)=>g.acc.get(b.pl)-g.acc.get(a.pl));this.set('vol')}
 votes(){if(this.vk&&this.vo_)for(const q of this.vo_.keys())this.vd.add(this.vk+'|'+q);if(this.vk&&this.vo_?.size&&this.o.vote)this.o.vote([...this.vo_.values()].map(o=>({xogo:this.vk,voto:o.v,motivo:o.t||null,xogadores:this.vn,rtt:o.r?Math.round(o.r):null})));this.vk=null;this.vo_=new Map}
 done(){const g=this.g;if(this.mod.rep){const m=max(...g.P.map(p=>p.score)),lo=min(...g.P.map(p=>p.score));for(const p of g.P){const a=(g.acc.get(p.pl)||0)+g.n-1-g.P.filter(q=>q.score>p.score+1e-6).length;p.sc2=a+(m>lo?(p.score-lo)/(m-lo)*.5:0)}g.P.forEach(p=>p.score=p.sc2)}if(!this.vk){this.vk=this.gk;this.vo_=new Map}this.vn=this.live().length;const lo=min(...g.P.map(p=>p.score)),S=[...g.P].sort((a,b)=>b.score-a.score);S.forEach(p=>{p.pos=1+g.P.filter(q=>q.score>p.score+1e-6).length;const v=p.add=PTS(p.pos,g.n,p.score<=lo+1e-6,this.live().length);this.gain.set(p.pl,v)});this.rk=S;this.nes=0;this.vtt=0;this.esp=0;AU.fx('win');this.set('res')}
 fin(){this.votes();this.rkF=this.list().sort((a,b)=>b.score-a.score);AU.fx('win');this.set('final');for(let i=0;i<4;i++)setTimeout(()=>{this.conf(rnd(200,1400),rnd(100,400),CH[this.rkF[0].ch].col,60);AU.fx('boom')},900+i*600)}
 conf(x,y,col,n){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(150,900);this.parts.push({x,y,vx:cos(a)*v,vy:sin(a)*v-250,r:rnd(TAU),s:rnd(-9,9),z:rnd(9,24),c:pick([col,col,'#fff','#ffc62b']),l:rnd(.8,1.7)})}}
 /* estado para cada mando; só se envía se cambia */
 push(){for(const p of this.P.values())if(p.bot)p.name=NCH[p.ch][LG];if(!this.net)return;const ld=this.lead(),pl=this.live().length,R=this.list().sort((a,b)=>b.score-a.score);
  for(const p of this.list()){if(p.bot)continue;const inG=this.grp?.includes(p);const m={a:'p',st:this.st,n:p.name,ch:p.ch,ld:p===ld,pts:p.score,np:pl};
   m.l=LG;if(this.st=='lobby'){m.nr=this.nr;m.pl=this.pl}if(['intro','count','play','vol'].includes(this.st)){m.g=this.gk;m.inG=!!inG;m.rdy=!!p.rdy;m.f=p.f;m.rn=this.rd+'/'+this.hi;if(this.st=='play'&&this.g?.over)m.over=1}
   if(this.st=='rul'){m.sp=p===this.sp;m.sn=this.sp.name}if(this.vk&&this.o.vote&&(this.st=='res'||this.st=='board'))m.vk=this.vk;if(this.st=='res'){const q=this.rk.find(q=>q.pl===p);if(q){m.pos=q.pos;m.add=q.add}}if(this.st=='rul'||this.st=='board'||this.st=='final')m.pos=1+R.filter(q=>q.score>p.score).length;if(['res','board'].includes(this.st)&&this.esc().length)m.es=1;
   const s=JSON.stringify(m);if(s!==p.ss||p.sent==-1){p.ss=s;p.sent=0;m.q=p.ls=++this.seq;p.lm=m;this.to(p.pid,m)}}
  this.ui?.()}
 /* quen está escribindo unha recensión: a tele agarda, como moito 60 s, e quen manda pode seguir */
 esc(){return this.list().filter(p=>p.es&&p.conn&&!p.bot)}
 agarda(t){if(this.nes)return 0;if(this.esc().length){this.esp||(this.esp=t);return t-this.esp<60}return this.vtt&&t-this.vtt<3&&t-this.tt<14}
 /* se a tele non dá para máis, baixa a resolución e garda os personaxes como imaxes */
 rend(d){if(d>.25||document.hidden)return;this.pf=lerp(this.pf??.016,d,.03);this.pn=(this.pn||0)+d;if(this.pn>3.5&&this.pf>.0215&&(this.ql||0)<2){this.ql=(this.ql||0)+1;this.pn=0;this.pf=.016;LOW=this.ql;ls('tg-q',this.ql+'|'+new Date().toDateString())}}
 frame(){requestAnimationFrame(this.frame);const t=now();this.rend(t-this.last);const dt=min(.12,t-this.last);this.last=t;this.step(dt,t);this.draw(t,dt)}
 step(dt,t){const u=t-this.tt;
  for(const p of this.P.values())if(!p.bot&&!p.loc&&p.conn&&t-p.seen>8){p.conn=0;if(this.st=='lobby')this.P.delete(p.pid);this.push()}
  if(this.st=='rul'){if(!this.ws&&(this.sp.bot?u>.9:u>6||!this.sp.conn))this.ws=t;if(this.ws){const k=this.luz(t);if(k!=this.wk){this.wk=k;AU.fx('rul')}if(t-this.ws>3.6&&!this.wd){this.wd=1;AU.fx('win');this.conf(560,120,this.mod.bg,40)}if(t-this.ws>4.7){this.wd=0;this.heat()}}}
  else if(this.st=='intro'){const act=this.grp.filter(p=>p.conn);if(u>3&&act.every(p=>p.rdy)||u>16)this.begin()}
  else if(this.st=='count'){const k=Math.floor(u/.7);if(k!=this.ck){this.ck=k;AU.fx(k>=3?'go':'tic')}if(u>2.1){this.gs=t;this.g.t=0;this.set('play')}}
  else if(this.st=='play'){const g=this.g;if(!g.over){const n=Math.ceil(dt/.034)||1;for(let i=1;i<=n&&!g.over;i++){g.t=t-this.gs-dt*(n-i)/n;for(const p of g.P)if(p.pl.bot&&!(p.fin&&this.gk!='aterra'))this.mod.bot(g,p,dt/n);this.mod.upd(g,dt/n);if(g.t>g.T&&!g.over)g.end()}
   /* o que pasa na tele cóntao tamén o móbil de cada quen */
   for(const p of g.P)if(p.fx&&p.fx!==p._fx){p._fx=p.fx;if(!p.pl.bot&&p.fx.s)this.to(p.pl.pid,{a:'fx',s:p.fx.s,b:BAD(p.fx)?0:1})}if(g.over)this.push()}else if(t-g.et>.9){if(g.vo<(this.mod.rep||1)&&(g.acc.t=(g.acc.t||0)+g.t)<42)this.volta();else this.done()}}
  else if(this.st=='vol'&&u>3){const g=this.g;this.list().forEach(p=>p.f={});this.begin(g.vo+1,g.acc)}
  else if(this.st=='cal'&&!this.cd&&this.cf&&(t-this.cf>7||this.list().every(p=>p.bot||!p.conn||this.cl.get(p)?.length>=8)))this.calfin();
  else if(this.st=='cal'&&(this.cd&&t-this.cd>4||u>60))this.set('lobby')
  else if(this.st=='res'&&u>3.6&&!(this.heats.length&&this.agarda(t))){if(this.heats.length)this.heat();else{this.list().forEach(p=>{p.old=p.score;p.score+=this.gain.get(p)||0});this.set('board')}}
  else if(this.st=='board'&&u>4.6&&!this.agarda(t))this.next();
  AU.play(this.st=='lobby'||this.st=='final'?6.2:this.st=='cal'?0:this.st=='play'?(['memoria','crono'].includes(this.gk)||this.mod.quiet||this.g?.mute?0:this.g&&this.g.T-this.g.t<5&&!this.mod.noclock?9:7.6):this.st=='count'?0:6.8)}
 draw(t,dt){const cv=this.cv,c=this.c,r=cv.parentElement.getBoundingClientRect(),d=min(2,devicePixelRatio||1,[1920,1280,960][this.ql||0]/max(1,r.width)),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w||!h)return;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const s=min(w/W,h/H),ox=(w-W*s)/2,oy=(h-H*s)/2,u=t-this.tt;this.tf={s,ox,oy,d};const bg=this.bgc();c.setTransform(1,0,0,1,0,0);c.fillStyle=bg;c.fillRect(0,0,w,h);
  c.setTransform(s,0,0,s,ox,oy);c.save();c.beginPath();c.rect(0,0,W,H);c.clip();if(this.tr>.01){const q=this.tr**2;c.translate(22*q*sin(t*41),18*q*sin(t*53+1));this.tr=max(0,this.tr-dt*1.5)}
  this['d_'+this.st](c,t,u);this.rat(c);
  this.parts=this.parts.filter(p=>(p.l-=dt)>0);for(const p of this.parts){p.vy+=1300*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.s*dt;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(1,cos(p.r*1.7));c.globalAlpha=clamp(p.l*3);c.fillStyle=p.c;c.fillRect(-p.z/2,-p.z/3,p.z,p.z*.66);c.restore()}
  c.restore()}
 bgc(){return['intro','count','play','res','vol'].includes(this.st)?this.mod.bg:this.st=='rul'||this.st=='board'||this.st=='final'?'#33225a':'#ffc62b'}
 rays(c,x,y,col,t,n=14){for(let i=0;i<n;i++){const q=i/n*TAU+t*.06;c.beginPath();c.moveTo(x,y);c.arc(x,y,1900,q,q+TAU/n/2);c.fillStyle=col;c.fill()}}
 logo(c,x,y,z,t){const s='Trangalladas',C=['#e8382f','#2f66e0','#2fa553','#ec5fa3','#9156d8'];c.font=z+'px '+F1;const w=[...s].map(q=>c.measureText(q).width),tw=w.reduce((a,b)=>a+b);let X=x-tw/2;[...s].forEach((q,i)=>{const j=max(0,sin(t*2.4-i*.45))**6*z*.16;txt(c,q,X+w[i]/2,y-j,z,C[i%5],{rot:(i%2?1:-1)*.055,sh:INK,shd:z*.07});X+=w[i]})}
 d_lobby(c,t){this.rays(c,1080,470,'#ffd24f',t);this.logo(c,800,120,this.o.solo?150:128,t);txt(c,L('lema'),800,232,36,INK,{f2:1,max:1300});
  const solo=this.o.solo,P=this.list();
  if(!solo){rr(c,84,300,452,540,40,'#c98a12');rr(c,76,290,452,540,40,'#fff');
   if(this.qr){const n=this.qr.getModuleCount(),z=Math.floor(300/n),o=302-n*z/2;c.fillStyle=INK;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(this.qr.isDark(y,x))c.fillRect(o+x*z,322+y*z,z,z);txt(c,L('escanea'),302,656,25,INK,{f2:1,max:410});txt(c,this.host||'',302,690,27,'#2f66e0',{f2:1,max:410})}
   else{chr(c,4,302,520,1.5,{mood:'win',arms:'up'});wrap(c,L('abre'),302,580,29,390,INK)}
   txt(c,L('codigo'),302,732,24,'#7d6f93',{f2:1});txt(c,this.err?'!':this.ready?this.code:'····',302,784,76,'#e8382f')}
  const x0=solo?180:620,ww=solo?1240:900;for(let i=0;i<8;i++){const x=x0+ww*((i%4)+.5)/4,y=i<4?500:752;ell(c,x,y+4,88,20,'#eaa81c');ell(c,x,y,88,20,'#ffe28a');const p=P[i];if(p){const u=t-p.born;c.globalAlpha=p.conn?1:.4;chr(c,p.ch,x,y,1.35,{air:u<.5?300*(1-u/.5)**2:0,walk:null,arms:u<1.4?'up':undefined,mood:u<1.4?'win':'ok',sy:u>.5&&u<.65?.85:1});c.globalAlpha=1;rr(c,x-94,y+18,188,44,22,CH[p.ch].col);const lo=p.loc||!p.bot&&p.rt;txt(c,p.name,x+(lo?17:0),y+41,25,CH[p.ch].ink?INK:'#fff',{max:lo?124:170});if(!p.bot&&!p.loc&&p.lg!=null&&P.some(q=>q&&!q.bot&&!q.loc&&q.lg!=null&&q.lg!=LG)){const F=flg(LANGS[p.lg]);rr(c,x+46,y-26,54,38,8,'#fff');if(F.complete&&F.naturalWidth)c.drawImage(F,x+50,y-22,46,30)}if(p.loc)devic(c,p.loc,x-68,y+41,34,CH[p.ch].ink?INK:'#fff');else if(!p.bot&&p.rt)this.sinal(c,x-70,y+40,p.dc===0&&WHERE=='supa'?max(90,p.rt):p.rt)}}
  if(!solo)txt(c,L('mandoq'),302,872,27,INK,{f2:1,max:470});
  if(!P.length)txt(c,L('esperan'),x0+ww/2,640,44,INK,{f2:1,max:800});
  else{const l=this.lead();txt(c,l?.loc?L(l.loc=='mouse'?'menur':'menul'):P.length<2?L('faltan'):l&&!solo?L('manda'):'',x0+ww/2,300,32,INK,{f2:1,max:ww})}}
 slx(i){return 620+900*((i%4)+.5)/4}
 /* mostra: o xogo de verdade, pequeno, xogado por robots mentres se le a explicación */
 demo(k){const h=this,m=G[k],n=clamp(4,m.min||2,m.max||8),U=new Set,cs=[...this.grp.map(p=>p.ch),...shuffle(CH.map((_,i)=>i))].filter(q=>!U.has(q)&&U.add(q)).slice(0,n),d=Object.create(m);
  d.input=function(g,p,x){if(p.i==0){g.lv={m:x,t:g.t};if(x.d!=null)g.hd=x.d}return m.input.call(this,g,p,x)};d.k=k;
  d.go=()=>{const g=d.g={demo:1,t:0,T:m.T,n,vo:1,acc:new Map,lag:0,sfx(){},note(){},shake(){},conf(){},buzz(){},pad(p,f){Object.assign(p.pl.f,f)},end(){g.over=1}};g.P=cs.map((ch,i)=>({pl:{bot:1,name:NCH[ch][LG],ch,f:{},sk:1},i,ch,col:CH[ch].col,sk:i?rnd(.85,1):1.05,score:0}));d.init(g);d.w=0;for(let i=0;i<40&&!g.over;i++)d.st(.03)};
  d.st=dt=>{const g=d.g;if(g.over||g.t>16){d.w+=dt;if(d.w>1||!g.over)d.go();return}g.t+=dt;const a=g.P[0].n;for(const p of g.P)if(!(p.fin&&k!='aterra'))d.bot(g,p,dt);d.upd(g,dt);const q=g.P[0];if(q.x!=null){const X=q.x-(g.ox??q.x),Y=q.y-(g.oy??q.y),l=Math.hypot(X,Y),f=l>.004?1:0;g.dx=(g.dx||0)*.86+(f&&X/l)*.14;g.dy=(g.dy||0)*.86+(f&&Y/l)*.14;g.ox=q.x;g.oy=q.y}if(g.P[0].n!==a)g.ln=g.t;if(g.t>g.T)g.over=1};
  try{d.go();return d}catch(e){console.warn('mostra',k,e);return null}}
 /* que está a facer co mando o primeiro robot da mostra */
 dedo(ctl,g){const p=g.P[0],l=g.lv,f=l&&g.t-l.t<.2,k=ctl.k;
  if(k=='num')return{on:g.t%.9<.16?0:-1};if(k=='tap')return{on:f?max(0,ctl.b.findIndex(z=>z.k===l.m.v)):-1};if(k=='mash')return{on:g.t%.2<.1?0:-1};if(k=='alt')return{on:(g.t*5|0)%2};
  if(k=='duo')return{x:p.jx||0,y:p.jy||0,ox:-(1-ctl.b[0].w)/2,on:f&&l.m.b?ctl.b.findIndex(z=>z.k===l.m.b):-1};if(k=='swipe')return{sw:l&&g.t-l.t<.35?[l.m.v,(g.t-l.t)/.35]:0};if(k=='slide')return{v:ctl.f?.5+(p.u||0)/2:p.tx??p.v??p.x??.5};
  if(k=='hold')return{h:g.hd??(typeof p.h=='boolean'||typeof p.h=='number'?p.h:0)};if(k=='stick')return ctl.b[0].ic=='circ'?{a:g.t*6}:{x:p.jx||g.dx||0,y:p.jy||g.dy||0};return{}}
 phone(c,x,y,s,ctl,t,D={},col){const hz=ctl.o=='h',sw=hz?back((t-.5)/.6):0;c.save();c.translate(x,y);c.rotate(hz?-PI/2*sw:0);const w=230*s,h=440*s,b=max(6,14*s);if(col)rr(c,-w/2-b*1.8,-h/2-b*1.8,w+b*3.6,h+b*3.6,52*s,col);rr(c,-w/2-b,-h/2-b,w+b*2,h+b*2,44*s,INK);c.beginPath();c.roundRect(-w/2,-h/2,w,h,30*s);c.clip();c.rotate(hz?PI/2:0);const A=hz?h:w,B=hz?w:h;
  if(hz&&sw<.7){c.fillStyle='#fff';c.fillRect(-A/2,-B/2,A,B)}ctl.b.forEach((z,i)=>{const X=-A/2+z.x*A,Y=-B/2+z.y*B,ZW=z.w*A,ZH=z.h*B,on=D.on===i;c.fillStyle=z.col;c.fillRect(X,Y,ZW,ZH);if(on){c.fillStyle='rgba(255,255,255,.55)';c.fillRect(X,Y,ZW,ZH)}if(i){c.fillStyle=INK;const q=max(2,6*s);if(z.x)c.fillRect(X-q/2,Y,q,ZH);if(z.y)c.fillRect(X,Y-q/2,ZW,q)}
   const q=min(ZW,ZH),lone=ctl.b.length==1;if(!z.ic)txt(c,LB(z.lab),X+ZW/2,Y+ZH/2,q*.42,z.ink,{max:ZW*.86});else ico(c,z.ic,X+ZW/2,Y+ZH*(lone?.42:.5),q*(lone?.5:.54)*(on?.86:1),z.ink);if(z.ic&&lone)txt(c,LB(z.lab),X+ZW/2,Y+ZH*.42+q*.38,max(15,q*.15),z.ink,{max:ZW*.88})});
  const R=max(11,24*s),f=(x,y,r=R)=>{ell(c,x,y,r*1.5,r*1.5,'rgba(255,255,255,.45)');ell(c,x,y,r,r,'#fff')};if(D.on>=0&&D.on<ctl.b.length){const z=ctl.b[D.on];f(-A/2+(z.x+z.w/2)*A,-B/2+(z.y+z.h*.72)*B)}
  if(D.sw){const d=DV[D.sw[0]]||[0,0],e=ease(D.sw[1]);f(d[0]*A*.32*(e*2-1),d[1]*B*.3*(e*2-1))}if(D.v!=null)f((D.v-.5)*A*.8,B*.3);if(D.a!=null)f(cos(D.a)*A*.3,sin(D.a)*A*.3);else if(D.x!=null)f((D.ox||0)*A+D.x*A*.12,D.y*A*.12);if(D.h)f(0,B*.3,R*1.25);
  c.restore()}
 /* sorteo: un panel de xogos e unha luz que vai saltando e freando */
 luz(t){const n=this.wh.length;if(!this.ws)return Math.floor(t*7);const M=30,e=clamp((t-this.ws)/3.4);return 1e4+Math.min(M,Math.floor(M*(1-(1-e)**2.3)+1e-6))}
 cela(t){const n=this.wh.length;if(!this.ws)return(this.luz(t)*5)%n;return(this.wi+(1e4+30-this.luz(t))*5)%n}
 d_rul(c,t,u){for(let i=0;i<8;i++){c.fillStyle=i%2?'#33225a':'#2e1e52';c.fillRect(i*200,0,200,H)}const n=this.wh.length,on=this.cela(t),end=this.ws&&t-this.ws>3.5,cw=n>9?4:3,w=n>9?252:320,h=n>9?226:226,X=70+w/2,Y=108+h/2;
  rr(c,40,76,cw*w+44,Math.ceil(n/cw)*h+50,44,'#140b2b');rr(c,40,66,cw*w+44,Math.ceil(n/cw)*h+50,44,'#ffc62b');for(let i=0;i<46;i++){const PW=cw*w+44,PH=Math.ceil(n/cw)*h+50,q=i/46*2*(PW+PH);const[a,b]=q<PW?[q,0]:q<PW+PH?[PW,q-PW]:q<2*PW+PH?[2*PW+PH-q,PH]:[0,2*(PW+PH)-q];ell(c,40+clamp(a,14,PW-14),66+clamp(b,14,PH-14),6.5,6.5,(i+(t*(this.ws?12:5)|0))%2?'#fff':'#e8382f')}
  this.wh.forEach((k,i)=>{const x=X+(i%cw)*w-8,y=Y+(i/cw|0)*h-17,l=i==on,z=end&&l?1+.04*sin(t*14):l?1.04:1;c.save();c.translate(x,y);c.scale(z,z);rr(c,-w/2+7,-h/2+7,w-14,h-14,26,l?'#fff':'#24163d');rr(c,-w/2+14,-h/2+14,w-28,h-28,20,G[k].bg);ICN.go(c,k,0,-20,142);rr(c,-w/2+14,h/2-56,w-28,42,[0,0,20,20],l?'#fff':'rgba(36,22,61,.82)');txt(c,LGt(k,0),0,h/2-35,23,l?INK:'#fff',{max:w-46});if(!l){c.globalAlpha=end?.72:.3;rr(c,-w/2+7,-h/2+7,w-14,h-14,26,'#24163d')}c.restore()});
  const x=1345;if(end){const k=back((t-this.ws-3.5)/.35);c.save();c.translate(x,400);c.scale(k,k);icona(c,this.gk,0,-70,300);wrap(c,LGt(this.gk,0),0,140,54,440,'#fff',1.1,{f2:0,sh:INK});c.restore()}
  else{txt(c,L(this.ws?'ruleta':'quexira'),x,190,this.ws?54:40,'#fff',{sh:INK,max:440});if(!this.ws)txt(c,this.sp.name,x,262,54,CH[this.sp.ch].lt,{max:440});chr(c,this.sp.ch,x,640,2.4,{mood:this.ws?'wow':'win',arms:'up'})}
  rr(c,x-130,790,260,60,30,'#140b2b');txt(c,L('ronda')+' '+this.rd+'/'+this.nr,x,821,27,'#fff',{max:230})}
 d_intro(c,t,u){const m=this.mod,k=back(u/.45),d=this.dem,P=this.grp,hz=m.ctl.o=='h';this.rays(c,1100,370,'rgba(255,255,255,.13)',t,12);
  /* esquerda: nome e explicación */
  rr(c,52,44,120,120,34,'#fff');icona(c,this.gk,112,104,106);rr(c,184,56,270,52,26,INK);txt(c,L('ronda')+' '+this.rd+'/'+this.nr,319,83,27,'#fff',{max:240});if(this.nh>1||m.even){rr(c,184,116,270,46,23,'#fff');txt(c,this.nh>1?L('quenda')+' '+this.hi+'/'+this.nh:L('enequipos'),319,140,24,INK,{max:240})}
  c.save();c.translate(58-(1-k)*700,0);const nm=LGt(this.gk,0),z=nm.length>20?58:nm.length>12?66:74,h=wrap(c,nm,0,232,z,560,'#fff',1.12,{f2:0,a:'left',sh:INK}),s=LGt(this.gk,1);c.font='700 35px '+F2;let n=1,l='';for(const q of s.split(' ')){if(l&&c.measureText(l+' '+q).width>500){n++;l=q}else l=l?l+' '+q:q}const y0=214+h,bh=n*42+44;rr(c,0,y0,560,bh,30,'#fff');wrap(c,s,30,y0+44,35,500,INK,1.2,{a:'left'});c.restore();
  /* dereita: o xogo en marcha */
  const X=660,Y=56,S=.55,w2=W*S,h2=H*S;rr(c,X-14,Y-4,w2+28,h2+28,30,'rgba(36,22,61,.35)');rr(c,X-14,Y-14,w2+28,h2+28,30,INK);c.save();c.beginPath();c.roundRect(X,Y,w2,h2,16);c.clip();c.fillStyle=m.bg;c.fillRect(X,Y,w2,h2);
  if(d){try{d.st(min(.05,max(0,t-(d.lt??t))));d.lt=t;c.save();c.translate(X,Y);c.scale(S,S);d.draw(c,d.g);c.restore()}catch(e){console.warn('mostra',this.gk,e);this.dem=null}}else ICN.go(c,this.gk,X+w2/2,Y+h2/2,340);c.restore();
  rr(c,X+w2-216,Y+h2+2,206,42,21,'#ffc62b');txt(c,L('mostra'),X+w2-113,Y+h2+24,22,INK,{max:184});
  /* abaixo: o mando, movéndose á vez */
  TIPOS[this.gk].slice(0,2).forEach((q,i)=>{const s=L('t2_'+q);c.font='22px '+F1;const w=c.measureText(s).width+36;rr(c,58+(i?this._tw+10:0),y0+bh+18,w,40,20,i?'rgba(36,22,61,.55)':INK);txt(c,s,58+(i?this._tw+10:0)+w/2,y0+bh+39,22,i?'#fff':'#ffc62b');if(!i)this._tw=w});
  const kd=[...new Set(P.filter(p=>!p.bot).map(p=>p.loc||'phone'))].sort((a,b)=>(b=='phone')-(a=='phone'));if(!kd.length)kd.push('phone');const cw=900/kd.length,D=d?this.dedo(m.ctl,d.g):{},cy=732;
  kd.forEach((q,i)=>{const x=X-10+cw*(i+.5);if(q=='phone'){const ss=hz?.62:.54,sx=kd.length>1?x:x-150;this.phone(c,sx,cy-(kd.length>1?14:0),kd.length>1?min(ss,cw/560,.5):ss,m.ctl,u,D,d?d.g.P[0].col:null);if(kd.length==1){const lx=sx+(hz?172:96);txt(c,L(hz?'horiz':'vert'),lx,cy-22,34,'#fff',{a:'left',sh:INK,shd:3,max:X+w2-lx});txt(c,L('comose'),lx,cy+24,25,'#fff',{a:'left',f2:1,max:X+w2-lx})}else txt(c,L('d_phone'),x,868,26,'#fff',{sh:INK,shd:3})}else devcard(c,q,x,cy+6,min(cw-34,330),270,m.ctl,t)});
  if(P.some(p=>p.loc&&!p.rdy))txt(c,L('prem'),338,680,26,'#fff',{f2:1,max:560});
  const sp=min(140,580/P.length);P.forEach((p,i)=>{const x=50+sp*(i+.5),y=836;chr(c,p.ch,x,y-10,min(.82,sp/118),{mood:p.rdy?'win':'ok',arms:p.rdy?'up':undefined});rr(c,x-sp*.46,y-2,sp*.92,36,18,CH[p.ch].col);txt(c,p.name,x,y+17,20,CH[p.ch].ink?INK:'#fff',{max:sp*.8})})}
 clock(c,g){if(this.mod.noclock)return;const u=clamp(1-g.t/g.T),l=Math.ceil(g.T-g.t),x=1528,y=72;ell(c,x,y+5,54,54,INK);ell(c,x,y,54,54,'#fff');c.beginPath();c.moveTo(x,y);c.arc(x,y,46,-PI/2,-PI/2+TAU*u);c.closePath();c.fillStyle=l<=5?'#e8382f':'#2f66e0';c.fill();ell(c,x,y,31,31,'#fff');txt(c,max(0,l),x,y+1,34,INK)}
 /* con mandos ou teclado, o xogo encolle un pouco e abaixo queda a lenda dos botóns */
 scn(c,f){const g=this.g;if(!g.P.some(p=>p.pl.loc)||!strip(this.mod.ctl,this.gk))return f();c.fillStyle=this.mod.bg;c.fillRect(0,0,W,H);c.save();c.translate(104,0);c.scale(.87,.87);c.beginPath();c.rect(0,0,W,H);c.clip();f();c.restore();legend(c,g,this.gk,now())}
 rat(c){const l=this.locs?.M.get('mouse'),q=this.locs,ct=l?.ctl;if(!ct||q.mx===undefined||!l.m.inG||!['count','play'].includes(this.st)||l.m.f?.out)return;const f=this.tf,r=this.cv,x=(q.mx*r.width-f.ox)/f.s,y=(q.my*r.height-f.oy)/f.s,z=ct.b[q.mz(ct)];const X=min(x+52,1550),Y=min(y+56,850);ell(c,X,Y,41,41,INK);ell(c,X,Y,35,35,z.col);z.ic?ico(c,z.ic,X,Y,40,z.ink):txt(c,LB(z.lab),X,Y,30,z.ink)}
 d_count(c,t,u){this.scn(c,()=>this.mod.draw(c,this.g));c.fillStyle='rgba(36,22,61,.45)';c.fillRect(0,0,W,H);const k=3-Math.floor(u/.7),v=(u%.7)/.7;if(k>0)txt(c,k,800,450,460*(1.25-.25*back(v*2.4)),'#fff',{sh:'#e8382f',shd:26})}
 d_vol(c,t,u){const g=this.g;this.scn(c,()=>this.mod.draw(c,g));c.fillStyle='rgba(36,22,61,.72)';c.fillRect(0,0,W,H);txt(c,L('volta')+' '+(g.vo+1),800,170,110,'#ffc62b',{sh:'#e8382f',max:1200});const R=this.vr,sp=min(190,1500/g.n);R.forEach((p,i)=>{const x=800+(i-(g.n-1)/2)*sp,k=back((u-.08*i)/.3);if(k<=0)return;chr(c,p.ch,x,620,min(1.4,sp/115)*k,{mood:i?'ok':'win',arms:i?undefined:'up'});tag(c,p,x,664,26,sp-12);txt(c,g.acc.get(p.pl),x,734,62,'#fff',{sh:INK})})}
 /* retardo da tele: unha bóla bota e quen manda toca cando a ve tocar o chan */
 /* sinal de cada móbil: verde ata 80 ms, amarelo ata 180, vermello de aí en diante */
 sinal(c,x,y,r){const q=SIN(r);ell(c,x,y,20,20,'#fff');for(let i=0;i<3;i++)rr(c,x-12+i*9,y+8-(6+i*5),6,6+i*5,2,i<=q?['#e8382f','#e2952a','#2fa553'][q]:'#d9cfe4')}
 d_cal(c,t,u){for(let i=0;i<8;i++){c.fillStyle=i%2?'#1f7a5c':'#247a60';c.fillRect(i*200,0,200,H)}const f=(u%.9)/.9,y=640-1500*f*(1-f)*.95,sq=f<.08||f>.92;txt(c,L(this.cd?'calfeito':'calmira'),800,110,this.cd?64:50,'#fff',{sh:INK,max:1450});c.fillStyle='#16513d';c.fillRect(0,690,W,210);ell(c,800,700,sq?150:90,sq?24:14,sq?'#ffc62b':'#103d2e');ell(c,800,y,sq?64:52,sq?42:52,'#e8382f');ell(c,784,y-16,13,9,'#ff9a8a');const P=this.list().filter(p=>!p.bot),sp=min(190,1500/max(1,P.length));P.forEach((p,j)=>{const x=800+(j-(P.length-1)/2)*sp,n=min(8,this.cl.get(p)?.length||0);chr(c,p.ch,x,828,.78,{mood:n>7?'win':'ok',arms:n>7?'up':undefined});if(this.cd&&p.cms!=null&&n>7)txt(c,Math.round(p.cms*1000)+' ms',x,868,30,'#fff',{max:sp-10});else for(let i=0;i<8;i++)ell(c,x+(i-3.5)*17,866,6,6,i<n?'#ffc62b':'#103d2e')});if(this.cd)txt(c,Math.round(this.lag*1000)+' ms',800,300,130,'#ffc62b',{sh:INK})}
 d_play(c,t,u){const g=this.g;this.scn(c,()=>{this.mod.draw(c,g);this.clock(c,g)});if(u<.7)txt(c,L('dalle'),800,400,230*back(u*5),'#fff',{sh:INK,rot:-.05,max:1400});if(g.over)txt(c,L('tempo'),800,430,200*back((t-g.et)*5),'#fff',{sh:INK,rot:.04,max:1400})}
 d_res(c,t,u){this.rays(c,800,400,'rgba(255,255,255,.15)',t);txt(c,LGt(this.gk,0),800,90,72,'#fff',{sh:INK,max:1400});const S=this.rk,n=S.length,sp=min(300,1480/n);
  S.forEach((p,i)=>{const x=800+(i-(n-1)/2)*sp,hh=lerp(n>4?84:104,340,p.add/max(10,...this.rk.map(q=>q.add))),k=back((u-.15*(n-i))/.4),y=900-hh*max(0,k);if(k<=0)return;const w=sp*.88;rr(c,x-w/2,y,w,H,[26,26,0,0],p.col);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x-w/2+12,y+14,w-24,8);const ink=CH[p.ch].ink?INK:'#fff';if(hh>158){txt(c,p.pos,x,y+66,min(76,w*.45),ink);txt(c,'+'+p.add,x,y+134,min(44,w*.26),ink)}else{txt(c,p.pos,x-w*.2,y+hh*.52,min(56,w*.32,hh*.8),ink);txt(c,'+'+p.add,x+w*.2,y+hh*.52,min(34,w*.22,hh*.6),ink)}
   chr(c,p.ch,x,y+4,min(1.7,sp/125),{mood:p.pos==1?'win':p.pos>=n&&n>2?'sad':'ok',arms:p.pos==1?'up':undefined,sy:p.pos==1?1+.05*sin(t*9):1});txt(c,p.pl.name,x,y-min(1.7,sp/125)*146,min(36,w*.2),'#fff',{sh:INK,max:w,shd:3});})}
 d_board(c,t,u){for(let i=0;i<8;i++){c.fillStyle=i%2?'#33225a':'#2e1e52';c.fillRect(i*200,0,200,H)}const v=ease((u-.9)/1.2);txt(c,L('clasif'),800,82,72,'#fff',{sh:INK,max:1000});
  const P=this.list(),A=[...P].sort((a,b)=>b.old-a.old||a.ord-b.ord),B=[...P].sort((a,b)=>b.score-a.score||a.ord-b.ord),mx=max(8,...P.map(p=>p.score)),lh=min(112,720/P.length),mv=ease((u-2.2)/.6);
  for(const p of P){const y=170+lh*(lerp(A.indexOf(p),B.indexOf(p),mv)+.5),s=lerp(p.old,p.score,v),x=250,w=max(lh,1080*s/mx);rr(c,x,y-lh*.36,1120,lh*.72,lh*.36,'#483473');rr(c,x,y-lh*.36,w,lh*.72,lh*.36,CH[p.ch].col);chr(c,p.ch,x+w-lh*.3,y+lh*.37,lh/118,{walk:u>.9&&u<2.1&&p.score>p.old?t*16:null,mood:B[0]==p&&u>2.6?'win':'ok',shadow:0});txt(c,p.name,x-20,y,min(36,lh*.4),'#fff',{a:'right',max:200});txt(c,Math.round(s),1400,y,min(56,lh*.6),'#fff',{a:'left'})}
  const E=this.esc();if(E.length&&!this.nes){const s='✎ '+E.map(p=>p.name).join(', ')+' '+L('escribe')+(this.esp?' · '+max(0,Math.ceil(60-(t-this.esp))):'');rr(c,400,842,800,50,25,'#ffc62b');txt(c,s,800,868,25,INK,{max:760})}
  rr(c,1290,46,250,60,30,INK);txt(c,L('ronda')+' '+this.rd+'/'+this.nr,1415,77,27,'#fff',{max:220});
  if(this.vk&&this.o.vote&&P.some(p=>p.loc)){const V=P.filter(p=>p.loc).map(p=>this.vo_.get(p.pid)?.v),n=v=>V.filter(q=>q==v).length;rr(c,40,46,300,64,32,INK);[['up',1],['dn',-1]].forEach(([k,v],i)=>{const x=72+i*146;ico(c,k,x,78,30,'#ffc62b');c.save();c.translate(x+40,78);if(i)c.scale(1,-1);ico(c,'th',0,0,34,i?'#ff9a8a':'#7dff9b');c.restore();if(n(v))txt(c,n(v),x+80,79,30,'#fff')})}}
 d_final(c,t,u){this.rays(c,800,420,'#432d74',t);const R=this.rkF,w=R[0];txt(c,L('gana')+' '+w.name,800,90,92,'#fff',{sh:'#e8382f',max:1040});
  [[1,470,250],[2,1130,170],[0,800,350]].forEach(([i,x,h])=>{const p=R[i];if(!p)return;const k=back((u-(i?.5-.2*i:.9))/.5);if(k<=0)return;const y=780-h*k;rr(c,x-150,y,300,900,[34,34,0,0],INK);rr(c,x-150,y-10,300,900,[34,34,0,0],CH[p.ch].col);const q=CH[p.ch].ink?INK:'#fff';txt(c,i+1,x,y+70,90,q);txt(c,p.name,x,y+134,34,q,{max:260});if(h>170)txt(c,p.score+' '+L('pts'),x,y+178,28,q,{f2:1});chr(c,p.ch,x,y-6,i?1.9:2.5,{mood:i?'ok':'win',arms:i?undefined:'up',air:i?0:max(0,sin(t*6))*40})});
  c.fillStyle='#24163d';c.fillRect(0,780,W,200);R.slice(3).forEach((p,i,a)=>{const x=800+(i-(a.length-1)/2)*250;chr(c,p.ch,x-60,872,.8,{});txt(c,(i+4)+'. '+p.name,x-14,822,26,'#fff',{a:'left',max:150});txt(c,p.score+' '+L('pts'),x-14,856,24,'#cdbdf0',{f2:1,a:'left'})})}
}
