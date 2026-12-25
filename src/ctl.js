/* ===== MANDOS, TECLADO E RATO =====
 Calquera aparello acaba mandando o mesmo ca o móbil. BIND di que botón ou tecla é cada zona,
 e as lendas da tele saen de aí mesmo.
 Tipos: ps, pad (outros mandos), k1 (WASD), k2 (frechas), mouse */
const KN={Space:'espazo',Enter:'Enter',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Semicolon:'Ñ'};
const K1=new Set(['Space',...'WASDQEFG'].map(k=>k.length>1?k:'Key'+k).concat([...'0123456789'].flatMap(d=>['Digit'+d,'Numpad'+d]))),K2=new Set(['Enter','NumpadEnter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyI','KeyO','KeyP','KeyH','KeyJ','KeyK','KeyL','Semicolon']);
const DIR={k1:{KeyW:'up',KeyS:'dn',KeyA:'lf',KeyD:'rt'},k2:{ArrowUp:'up',ArrowDown:'dn',ArrowLeft:'lf',ArrowRight:'rt'},pad:{u:'up',d:'dn',l:'lf',r:'rt',N:'up',S:'dn',W:'lf',E:'rt'}};DIR.ps=DIR.pad;
const SYM={circ:'E',cad:'W',tri:'N',rom:'S'},FACE={0:'S',1:'E',2:'W',3:'N'};
const _bd=new WeakMap;
function BIND(ctl,kind){let m=_bd.get(ctl);if(!m)_bd.set(ctl,m={});return m[kind]||(m[kind]=_bind(ctl,kind))}
function _bind(ctl,kind){const b=ctl.b,n=b.length,K=(...a)=>a.map(s=>s.split(' ').filter(Boolean).map(q=>/^[A-Z;]$/.test(q)?q==';'?'Semicolon':'Key'+q:/^[<>^v]$/.test(q)?{'<':'ArrowLeft','>':'ArrowRight','^':'ArrowUp',v:'ArrowDown'}[q]:q)),pd=kind=='pad'||kind=='ps',ps=kind=='ps';
 const P=(...a)=>a.map(s=>s.split(' '));
 if(ctl.k=='duo'&&kind=='mouse')return n==2?[[],[0,1]]:[[],[0,1],[2]];/* o rato leva a panca coa posición e o botón co clic */
 if(ctl.k=='duo'){const A=pd?(n==2?['S','E','W','N','R','L']:['S','N']):kind=='k1'?['Space']:['Enter','NumpadEnter'],B=pd?['W','E','R','L']:kind=='k1'?['KeyF','KeyG','KeyE']:['KeyK','KeyL','KeyJ'];return[[],A,B].slice(0,n)}
 if(ctl.tp&&kind!='mouse')return[pd?['S','E','W','N','R','L']:kind=='k1'?['Space']:['Enter','NumpadEnter']];
 if((ctl.j||ctl.g)&&kind!='mouse')return[pd?['S','E','W','N']:kind=='k1'?['Space','KeyW']:['Enter','ArrowUp']];
 if(kind=='mouse')return b.map((_,i)=>[i]);
 if(n==1)return pd?P('S E W N L R'):kind=='k1'?K('Space W A S D'):K('Enter ^ < > v');
 if(ctl.k=='num')return pd?P('S N u','E d'):kind=='k1'?K('W Space','S'):K('^ Enter','v');
 if(n==12)return kind=='k1'?b.map(z=>z.k<0?[]:['Digit'+z.k,'Numpad'+z.k]):b.map(()=>[]);
 if(n==2&&b[0].w==1)return pd?P('N u','S d'):kind=='k1'?K('W','S'):K('^','v');
 /* PlayStation: os símbolos do xogo son os do mando. A cruceta vai sempre por posición */
 const sy=dp=>{const f=b.map(z=>SYM[z.ic]),L=['N','S','W','E'].filter(q=>!f.includes(q));return b.map((z,i)=>[f[i]||L.shift(),...dp[i]])};
 if(n==2)return pd?(ps&&SYM[b[0].ic]?sy([['l','L'],['r','R']]):P('W l L','E r R')):kind=='k1'?K('A','D'):K('<','>');
 if(n==3)return pd?(ps&&SYM[b[0].ic]?sy([['l'],['u','d'],['r']]):P('W l','N u d S','E r')):kind=='k1'?K('A','S W','D'):K('<','^ v','>');
 if(ctl.dir)return pd?P('r E','l W','u N','d S'):kind=='k1'?K('D','A','W','S'):K('>','<','^','v');
 if(n==4)return pd?P('E r','W l','N u','S d'):kind=='k1'?K('A','S','D','F'):K('<','^','v','>');
 if(n==5)return pd?P('L','W','N S','E','R'):kind=='k1'?K('A','S','D','F','G'):K('H','J','K','L',';');
 return pd?(ps?P('E','W','N','S','R L','u l d r'):P('l','u','r','W','N S','E')):kind=='k1'?K('Q','W','E','A','S','D'):K('I','O','P','K','L',';')}

/* cada quen escoita no seu mando a nota que toca. Con f.sq (a secuencia), o móbil xa sabe se acertou */
function soa(s,v,i){const son=G[s.m.g]?.son,q=s.m.f?.sq;if(!son||!s.live)return;AU.go();const mu=s.zs&&ls('tg-sm')=='0',nota=()=>{const f=son(v);if(f&&!mu)typeof f=='string'?AU.fx(f):AU.note(f,.26)},S=s.sr==s.m.f?.r+s.m.g?s:Object.assign(s,{sr:s.m.f?.r+s.m.g,si:0,sx:0});
 if(q===undefined)return nota();if(!q||S.sx||S.si>=q.length)return;
 if(v===q[S.si]){S.si++;nota();if(s.zs)navigator.vibrate?.(25);if(S.si==q.length&&!mu)setTimeout(()=>AU.fx('ok'),240)}else{S.sx=1;if(!mu)AU.fx('bad');const z=s.zs?.children[i];if(z){z.classList.add('mal');setTimeout(()=>z.classList.remove('mal'),700)}}s.prog?.()}
/* s é o Pad do móbil ou un Loc da tele: gardan n, v, lz, held e saben emit() */
function inDn(s,kind,code){const c=s.ctl;if(!c||!s.live)return;const i=BIND(c,kind).findIndex(q=>q.includes(code)),k=c.k;
 if(k=='swipe'){const v=DIR[kind]?.[code];if(v)s.emit({v},1);return}if(c.tp){if(i>=0){s.pulse?.(0);s.emit({X:s.X,Y:s.Y,d:0},1)}return}if(k=='slide'&&c.g&&i>=0){s.pulse?.(0);(s.hg||(s.hg=new Set)).add(kind+code);return s.emit({d:1},1)}if(k=='slide'&&c.j&&i>=0){s.pulse?.(0);return s.emit({b:'A'},1)}if(k=='stick'||k=='slide'||i<0)return;s.pulse?.(i);if(k=='duo')return s.emit({b:c.b[i].k},1);
 if(k=='mash'){const t=now();if(t-(s.lt||0)<.06)return;s.lt=t;s.n=(s.n||0)+1;s.emit({n:s.n},1)}
 if(k=='alt'&&i!==s.lz){s.lz=i;s.n=(s.n||0)+1;s.emit({n:s.n},1)}
 if(k=='tap'){soa(s,c.b[i].k,i);if(c.h)(s.hz||(s.hz=new Map)).set(kind+code,c.b[i].k);s.emit(c.h?{v:c.b[i].k,d:1}:{v:c.b[i].k},1)}
 if(k=='num'){s.v=clamp((s.v||0)+c.b[i].k,0,99);s.lab?.();s.emit({v:s.v},1)}
 if(k=='hold'){(s.hs||(s.hs=new Set)).add(kind+code);s.held=1;s.emit({d:1},1)}}
function inUp(s,kind,code){if(s.hg?.delete(kind+code)){if(s.live)s.emit({d:0},1);return}if(s.hz?.has(kind+code)){const v=s.hz.get(kind+code);s.hz.delete(kind+code);if(s.live&&s.ctl?.h)s.emit({v,d:0},1);return}if(!s.hs?.delete(kind+code)||s.hs.size)return;s.held=0;s.zs?.children[0]?.classList.remove('on');if(s.live)s.emit({d:0},1)}
/* panca: en «stick» vai tal cal; en «slide» move o punto, ou empurra se o xogo é de forza (ctl.f) */
function inAx(s,x,y,dt){const c=s.ctl;if(!c||!s.live){s.ax='';return}const k=c.k;
 if(c.tp){if(x||y){s.X=clamp(s.X+x*dt*.62);s.Y=clamp(s.Y+y*dt*1.1);s.emit({X:+s.X.toFixed(4),Y:+s.Y.toFixed(4),d:1})}return}
 if(k=='stick'||k=='duo'){const q=x.toFixed(2)+' '+y.toFixed(2);if(q==(s.ax||'0.00 0.00'))return;s.ax=q;s.emit({x:+x.toFixed(2),y:+y.toFixed(2)},!x&&!y)}
 if(k=='slide'){if(c.f){const q=x.toFixed(2);if(q==(s.ax||'0.00'))return;s.ax=q;s.v=.5+x/2;s.emit({v:+s.v.toFixed(3)},!x)}else if(x){s.v=clamp((s.v??.5)+x*dt*(s.m.g=='recta'?.55:1.15));s.emit({v:+s.v.toFixed(3)})}if(s.kn&&(x||c.f)){s.kn(null,0,(.1+s.v*.8)*s.zs.clientWidth,s.zs.clientHeight*.76)}}}

/* le os aparellos: h.dn/up(dev,kind,code) · h.ax(dev,kind,x,y,dt) · h.gone(dev) */
class Devs{
 constructor(h){this.h=h;this.K=new Set;this.G=new Map;this.last=now();
  const kd=c=>K1.has(c)?'k1':K2.has(c)?'k2':c=='Backspace'?'kx':null,ed=e=>/INPUT|TEXTAREA/.test(e.target.tagName);
  addEventListener('keydown',e=>{const c=e.code||e.key,k=kd(c);if(this.stop||!k||ed(e)||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(e.repeat||this.K.has(c))return;this.K.add(c);h.dn(k,k,c)});
  addEventListener('keyup',e=>{const c=e.code||e.key,k=kd(c);if(this.stop||!k||ed(e))return;e.preventDefault();if(this.K.delete(c))h.up(k,k,c)});
  addEventListener('blur',()=>{for(const c of this.K)h.up(kd(c),kd(c),c);this.K.clear()});
  const f=()=>{if(this.stop)return;requestAnimationFrame(f);this.poll()};f()}
 poll(){const t=now(),dt=min(.05,t-this.last),h=this.h,K=this.K;this.last=t;const A=(a,b)=>(K.has(b)?1:0)-(K.has(a)?1:0);
  for(const[k,x,y]of[['k1',A('KeyA','KeyD'),A('KeyW','KeyS')],['k2',A('ArrowLeft','ArrowRight'),A('ArrowUp','ArrowDown')]]){const q=x&&y?.7071:1;h.ax(k,k,x*q,y*q,dt)}
  let L=[];try{L=[...(navigator.getGamepads?.()||[])].filter(p=>p&&p.connected)}catch{}
  for(const p of L){const id='g'+p.index;let o=this.G.get(id);if(!o){const s=p.id||'';o={b:new Set,kind:/054c|dualsense|dualshock|playstation|^wireless controller/i.test(s)?'ps':'pad'};this.G.set(id,o);h.back?.(id)}o.p=p;
   const B=i=>{const b=p.buttons[i];return b&&(b.pressed||b.value>.4)},n=new Set;for(const[i,c]of[[0,'S'],[1,'E'],[2,'W'],[3,'N'],[4,'L'],[6,'L'],[5,'R'],[7,'R'],[8,'se'],[9,'st'],[12,'u'],[13,'d'],[14,'l'],[15,'r']])if(B(i))n.add(c);
   let x=p.axes[0]||0,y=p.axes[1]||0,l=Math.hypot(x,y);if(l<.22)x=y=0;else{const q=min(1,(l-.22)/.68)/l;x*=q;y*=q}const X=n.has('r')-n.has('l'),Y=n.has('d')-n.has('u');if(X||Y){const q=X&&Y?.7071:1;x=X*q;y=Y*q}
   const e=v=>v>.62||(v>.4&&o.h);o.h=0;if(max(abs(x),abs(y))>.4){const H=abs(x)>abs(y);const c=H?(x>0?'r':'l'):(y>0?'d':'u');o.h=o.b.has(c);if(e(H?abs(x):abs(y)))n.add(c)}
   for(const c of o.b)if(!n.has(c))h.up(id,o.kind,c);for(const c of n)if(!o.b.has(c))h.dn(id,o.kind,c);o.b=n;h.ax(id,o.kind,x,y,dt)}
  for(const[id,o]of this.G)if(!L.includes(o.p)&&!L.some(p=>'g'+p.index==id)){this.G.delete(id);for(const c of o.b)h.up(id,o.kind,c);h.gone?.(id)}}
 rumble(id,ms=180){try{this.G.get(id)?.p.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:.7,weakMagnitude:.7})?.catch?.(()=>{})}catch{}}
}

/* xogador conectado directamente á tele */
class Loc{constructor(R,dev,kind){this.R=R;this.dev=dev;this.kind=kind;this.pid='l_'+dev;this.m={st:'lobby'};this.t0=now()}
 get ctl(){return this.m.g&&G[this.m.g]?.ctl}
 get live(){return this.m.inG&&this.m.st=='play'&&!this.m.f?.done&&!this.m.f?.out&&!this.m.over}
 emit(d){this.R.h.on(this.pid,{a:'in',...d})}
 zero(){this.n=0;this.lz=-1;this.held=0;this.hs?.clear();this.ax='';const p=this.R.h.g?.P.find(p=>p.pl.pid==this.pid);this.v=this.ctl?.k=='slide'?p?.tx??.5:0;[this.X,this.Y]=this.m.f?.p0||[.5,.5]}
 on(m){if(m.a=='bz')return this.R.D.rumble(this.dev);if(m.a!='p')return;const o=this.m;this.m=m;if(m.st=='play'&&(o.st!='play'||m.f?.r!==o.f?.r||(o.f?.done&&!m.f?.done)))this.zero()}}
class Locals{
 constructor(h,stage){this.h=h;this.M=new Map;this.D=new Devs(this);this.stage=stage;const at=e=>{const b=stage.getBoundingClientRect();this.mx=clamp((e.clientX-b.left)/b.width,0,.999);this.my=clamp((e.clientY-b.top)/b.height,0,.999);this.asp=b.width/b.height};
  const on=()=>this.M.get('mouse');
  stage.addEventListener('pointerdown',e=>{at(e);const l=on();if(!l){this.slot(e);return}if(h.st=='lobby'&&this.slot(e))return;e.preventDefault();try{stage.setPointerCapture(e.pointerId)}catch{}this.md=[e.clientX,e.clientY];if(['play','count'].includes(h.st))inDn(l,'mouse',this.mz(l.ctl));else this.dn('mouse','mouse','S')});
  stage.addEventListener('pointermove',e=>{at(e);const l=on(),c=l?.ctl;if(!c)return;if(c.k=='swipe'&&this.md){const x=e.clientX-this.md[0],y=e.clientY-this.md[1];if(Math.hypot(x,y)>34){this.md=null;if(l.live)l.emit({v:abs(x)>abs(y)?(x>0?'rt':'lf'):(y>0?'dn':'up')})}}});
  for(const k of['pointerup','pointercancel'])stage.addEventListener(k,()=>{this.md=null;const l=on();if(l){for(const q of[...(l.hs||[])])inUp(l,'mouse',+q.slice(5))}});
  stage.addEventListener('contextmenu',e=>{if(on())e.preventDefault()})}
 mz(c){if(!c)return 0;const i=c.b.findIndex(z=>this.mx>=z.x&&this.mx<z.x+z.w&&this.my>=z.y&&this.my<z.y+z.h);return max(0,i)}
 to(pid,m){const l=[...this.M.values()].find(l=>l.pid==pid);if(l)l.on(m);return!!l}
 join(dev,kind){const h=this.h,l=new Loc(this,dev,kind),N={ps:'n_pad',pad:'n_pad',k1:'n_k',k2:'n_k',mouse:'n_m'}[kind];let nm=L(N);if(kind!='mouse'){let i=1;while(h.list().some(p=>p.name==nm+' '+i))i++;nm+=' '+i}this.M.set(dev,l);h.on(l.pid,{a:'hi',n:nm,c:-1});const p=h.P.get(l.pid);if(!p){this.M.delete(dev);return}p.loc=kind;p.lc=l;h.push();this.D.rumble(dev,120)}
 leave(dev){const l=this.M.get(dev);if(!l)return;this.M.delete(dev);this.h.P.delete(l.pid);this.h.push()}
 gone(dev){const l=this.M.get(dev);if(!l)return;if(this.h.st=='lobby')return this.leave(dev);const p=this.h.P.get(l.pid);if(p){p.conn=0;this.h.push()}}
 back(dev){const l=this.M.get(dev),p=l&&this.h.P.get(l.pid);if(p){p.conn=1;this.h.push()}}
 up(dev,kind,code){const l=this.M.get(dev);if(l)inUp(l,kind,code)}
 ax(dev,kind,x,y,dt){const l=this.M.get(dev);if(l)inAx(l,x,y,dt);const m=dev=='k1'&&this.M.get('mouse');if(m&&this.mx!==undefined&&m.ctl){if(m.ctl.k=='slide'&&m.live){const v=clamp((this.mx-.1)/.8);if(v!==m.v){m.v=v;m.emit({v:+v.toFixed(3)})}}if(m.ctl.tp){if(m.live&&(abs(m.X-this.mx)>.001||abs(m.Y-this.my)>.001)){m.X=this.mx;m.Y=this.my;m.emit({X:+m.X.toFixed(4),Y:+m.Y.toFixed(4),d:1})}}else if(m.ctl.k=='stick'||m.ctl.k=='duo'){let X=(this.mx-.5)*this.asp/.26,Y=(this.my-.5)/.26,q=Math.hypot(X,Y);if(q<.15)X=Y=0;else if(q>1){X/=q;Y/=q}inAx(m,X,Y,dt)}}}
 dn(dev,kind,code){const h=this.h;AU.go();if(kind=='kx'){const k=[...this.M.values()].reverse().find(l=>l.kind=='k1'||l.kind=='k2');if(k&&h.st=='lobby')this.leave(k.dev);return}
  const l=this.M.get(dev),p=l&&h.P.get(l.pid);if(!p){if(h.st=='lobby'||h.st=='final'){this.M.delete(dev);if(!(h.st=='final'&&now()-h.tt<3))this.join(dev,kind)}return}
  const u=now()-h.tt,D=DIR[kind]?.[code],go=code=='st'||code=='Enter';
  if(h.st=='lobby'){if(now()-l.t0<.4)return;const pd=kind=='pad'||kind=='ps',d=pd?({u:'up',d:'dn',l:'lf',r:'rt'})[code]:D;if(d=='lf'||d=='rt')h.on(l.pid,{a:'ch'});else if(d=='up')h.cmd('bot');else if(d=='dn')h.cmd('nr',{5:10,10:20,20:5}[h.nr]||10);else if(code=='se')this.leave(dev);else if(go&&now()-l.t0>1)h.cmd('start')}
  else if(h.st=='cal')h.on(l.pid,{a:'cal',t:now()});
  else if(h.st=='rul'){if(u>.5)h.on(l.pid,{a:'rdy'})}
  else if(h.st=='intro'){if(code=='se')h.cmd('skip');else if(u>.7&&h.grp.includes(p)&&!p.rdy)h.on(l.pid,{a:'rdy'})}
  else if(h.st=='board'){if(u>.6&&(D=='up'||D=='dn')){h.on(l.pid,{a:'vt',v:D=='up'?1:-1});AU.fx('tap')}}
  else if(h.st=='final'){if(u>2.5&&(go||code=='S'||code=='Space'))h.cmd('start')}
  else inDn(l,kind,code)}
 /* tocar o nome dun mando na sala para cambialo */
 slot(e){const h=this.h,f=h.tf;if(h.st!='lobby'||!f)return;const b=this.stage.getBoundingClientRect(),x=((e.clientX-b.left)*f.d-f.ox)/f.s,y=((e.clientY-b.top)*f.d-f.oy)/f.s;const i=h.list().findIndex((p,i)=>p.loc&&abs(x-h.slx(i))<100&&y>(i<4?330:590)&&y<(i<4?565:820));if(i<0)return;const p=h.list()[i],l=[...this.M.values()].find(l=>l.pid==p.pid);
  app.querySelector('.edn')?.remove();const d=$(`<form class="edn"><input maxlength="12" autocomplete="off" aria-label="${L('nome')}"><button class="big">OK</button><button type="button" class="lnk">${L('quitar')}</button></form>`),q=d.firstChild;q.value=p.name;d.onsubmit=e=>{e.preventDefault();p.name=q.value.trim().slice(0,12)||p.name;d.remove();h.push()};d.lastChild.onclick=()=>{d.remove();this.leave(l.dev)};app.append(d);setTimeout(()=>{q.focus();q.select()});return true}
}

/* ----- debuxos: o que hai que premer en cada aparello ----- */
function gly(c,kind,code,x,y,s,al=1){const K=KN[code]||String(code).replace(/^(Key|Digit|Numpad)/,'');
 if(kind=='k1'||kind=='k2'){const t=K=='espazo'?L('espazo'):K,w=t.length>1?s*(.5+t.length*.27):s;rr(c,x-w/2,y-s/2+s*.09,w,s,s*.2,'#8d82a3');rr(c,x-w/2,y-s/2,w,s*.94,s*.2,'#fff');if(DIR.k2[code])ico(c,DIR.k2[code],x,y-s*.02,s*.62,INK);else txt(c,t,x,y,t.length>1?s*.4:s*.6,INK,{f2:t.length>1});return}
 if(code=='L'||code=='R'){rr(c,x-s*.55,y-s*.36,s*1.1,s*.72,s*.26,INK);txt(c,code+'1',x,y,s*.42,'#fff');return}
 if('udlr'.includes(code)){const a=s*.17;c.fillStyle=INK;rr(c,x-a,y-s/2,2*a,s,a*.5,INK);rr(c,x-s/2,y-a,s,2*a,a*.5,INK);const[dx,dy]={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[code];ell(c,x+dx*s*.33,y+dy*s*.33,s*.15,s*.15,'#ffc62b');return}
 const Q={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]},r=s*.17;
 if(kind=='ps'){ell(c,x,y,s*.5,s*.5,INK);c.lineWidth=s*.09;c.strokeStyle='#fff';c.lineCap=c.lineJoin='round';const q=s*.22;c.beginPath();if(code=='E')c.arc(x,y,q*1.1,0,TAU);else if(code=='W')c.rect(x-q,y-q,2*q,2*q);else if(code=='N'){c.moveTo(x,y-q*1.2);c.lineTo(x+q*1.15,y+q*.8);c.lineTo(x-q*1.15,y+q*.8);c.closePath()}else{c.moveTo(x-q,y-q);c.lineTo(x+q,y+q);c.moveTo(x+q,y-q);c.lineTo(x-q,y+q)}c.stroke();return}
 for(const k in Q)ell(c,x+Q[k][0]*s*.34,y+Q[k][1]*s*.34,r+s*.03,r+s*.03,INK);const q=Q[code];if(q){ell(c,x+q[0]*s*.34,y+q[1]*s*.34,r+s*.05,r+s*.05,'#fff');ell(c,x+q[0]*s*.34,y+q[1]*s*.34,r,r,'#e8382f')}}
function devic(c,kind,x,y,s,col=INK){const D=col=='#fff'?INK:'#fff';if(kind=='mouse'){rr(c,x-s*.27,y-s*.42,s*.54,s*.84,s*.27,col);rr(c,x-s*.04,y-s*.28,s*.08,s*.2,s*.04,D);return}
 if(kind=='phone'){rr(c,x-s*.24,y-s*.44,s*.48,s*.88,s*.1,col);rr(c,x-s*.18,y-s*.34,s*.36,s*.66,s*.03,D);return}
 if(kind[0]=='k'){rr(c,x-s*.5,y-s*.3,s,s*.6,s*.1,col);for(let j=0;j<2;j++)for(let i=0;i<4;i++)rr(c,x-s*.4+i*s*.21,y-s*.2+j*s*.17,s*.15,s*.12,s*.03,D);rr(c,x-s*.25,y+s*.13,s*.5,s*.09,s*.03,D);return}
 c.fillStyle=col;c.beginPath();c.moveTo(x-s*.3,y-s*.3);c.lineTo(x+s*.3,y-s*.3);c.bezierCurveTo(x+s*.5,y-s*.3,x+s*.62,y+s*.36,x+s*.44,y+s*.38);c.bezierCurveTo(x+s*.32,y+s*.4,x+s*.26,y+s*.14,x+s*.16,y+s*.14);c.lineTo(x-s*.16,y+s*.14);c.bezierCurveTo(x-s*.26,y+s*.14,x-s*.32,y+s*.4,x-s*.44,y+s*.38);c.bezierCurveTo(x-s*.62,y+s*.36,x-s*.5,y-s*.3,x-s*.3,y-s*.3);c.fill();rr(c,x-s*.35,y-s*.11,s*.2,s*.06,s*.02,D);rr(c,x-s*.28,y-s*.18,s*.06,s*.2,s*.02,D);for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0]])ell(c,x+s*.26+a*s*.075,y-s*.08+b*s*.075,s*.036,s*.036,D)}
/* cartón de instrucións dun aparello, dentro dun cadro w×h centrado en x,y */
function devcard(c,kind,x,y,w,h,ctl,t){const cap=min(44,h*.13),H2=h-cap-8,X=x-w/2,Y=y-h/2,Bd=BIND(ctl,kind);rr(c,X-8,Y-2,w+16,H2+16,30,'rgba(36,22,61,.35)');rr(c,X-8,Y-8,w+16,H2+16,30,INK);c.save();c.beginPath();c.roundRect(X,Y,w,H2,22);c.clip();
 const z0=ctl.b[0],free=['stick','slide','swipe'].includes(ctl.k),cy=Y+H2/2;
 if(free){c.fillStyle=z0.col;c.fillRect(X,Y,w,H2);const q=min(w*.5,H2)*.9;let dx,dy;if(ctl.k=='stick'){dx=cos(t*(z0.ic=='circ'?7:2.4));dy=sin(t*(z0.ic=='circ'?7:2.4))}else if(ctl.k=='slide'){dx=sin(t*2.4);dy=0}else{const D=ctl.b[0].ic=='up'?['up','dn']:ctl.b[0].ic=='lat'?['lf','rt']:DK,d=DV[D[(t*1.2|0)%D.length]],e=(t*1.2)%1<.5?1:0;dx=d[0]*e;dy=d[1]*e}
  if(kind=='mouse'){const mx=x+dx*w*.26,my=cy-H2*.06+dy*H2*.24;ell(c,x,cy-H2*.06,7,7,'rgba(255,255,255,.6)');poly(c,[[mx,my],[mx,my+q*.24],[mx+q*.06,my+q*.18],[mx+q*.17,my+q*.17]],'#fff')}
  else if(kind[0]=='k'){const s=q*.27,k=kind=='k1'?['KeyW','KeyA','KeyS','KeyD']:['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'],v=[dy<-.4,dx<-.4,dy>.4,dx>.4];[[0,-1],[-1,0],[0,0],[1,0]].forEach(([a,b],i)=>{if(ctl.k=='slide'&&a==0)return;gly(c,kind,k[i],x+a*s*1.14,cy+(b+.35)*s*1.14+(v[i]?s*.08:0),v[i]?s*.92:s);})}
  else{ell(c,x,cy-H2*.05,q*.34,q*.34,'rgba(36,22,61,.45)');ell(c,x+dx*q*.15,cy-H2*.05+dy*q*.15,q*.23,q*.23,INK);ell(c,x+dx*q*.15,cy-H2*.05+dy*q*.15,q*.17,q*.17,'#fff')}
  txt(c,['arr','desl'].includes(z0.lab)?L('move'):LB(z0.lab),x,Y+H2-min(26,H2*.09),min(30,H2*.11),z0.ink,{max:w*.9})}
 else{const nk=ctl.b.filter(z=>z.k!==-1||ctl.k=='num').length,k=(t*1.6)%nk|0,on=(t*1.6)%1<.35;ctl.b.forEach((z,i)=>{const a=X+z.x*w,b=Y+z.y*H2,W2=z.w*w,H3=z.h*H2;c.fillStyle=z.col;c.fillRect(a,b,W2,H3);if(on&&i==k){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(a,b,W2,H3)}if(z.x){c.fillStyle=INK;c.fillRect(a-3,b,6,H3)}if(z.y){c.fillStyle=INK;c.fillRect(a,b-3,W2,6)}
   const mx=a+W2/2,my=b+H3/2,q=min(W2,H3),lb=LB(z.lab),B=Bd[i];if(kind=='mouse'){z.ic?ico(c,z.ic,mx,my,q*.5,z.ink):txt(c,lb,mx,my,q*.42,z.ink,{max:W2*.86});return}if(ctl.k=='duo'&&!i){ico(c,'all',mx,my-q*.06,q*.44,z.ink);txt(c,L('move'),mx,b+H3-22,24,z.ink,{max:W2*.9});return}if(!B?.length)return;
   if(ctl.b.length==1){const G2=kind[0]=='k'?B.slice(0,1):['S'],s=q*(kind[0]=='k'?.34:.5);kind[0]=='k'?gly(c,kind,G2[0],mx,my-q*.06,s*(on?.92:1)):devic(c,kind,mx,my-q*.06,q*.72,'#fff');if(kind[0]!='k'&&on)for(const[u,v]of[[0,-1],[1,0],[0,1],[-1,0]])ell(c,mx+q*.72*(.26+u*.075),my-q*.06+q*.72*(v*.075-.08),q*.034,q*.034,'#e8382f');txt(c,lb,mx,b+H3-min(26,H3*.09),min(30,q*.12),z.ink,{max:W2*.9});return}
   const wd=W2>H3*1.25,s=min(wd?min(q*.62,W2*.34):q*.46,110);if(!z.ic){txt(c,lb,mx,my-q*.2,q*.3,z.ink,{max:W2*.86});gly(c,kind,B[0],mx,my+q*.24,s*.8)}else if(wd){ico(c,z.ic,mx-W2*.22,my,s*.9,z.ink);gly(c,kind,B[0],mx+W2*.22,my,s)}else{const lg=H3>W2*1.2;ico(c,z.ic,mx,my-(lg?q*.42:q*.24),q*(lg?.42:.36),z.ink);gly(c,kind,B[0],mx,my+(lg?q*.24:q*.22),s*(lg?1:.85))}})}
 c.restore();txt(c,L('d_'+(kind=='ps'?'pad':kind)),x,Y+H2+cap*.62+8,cap*.72,'#fff',{sh:INK,shd:3,max:w})}
/* tira de abaixo durante o xogo: que botón é cada opción */
const strip=(ctl,gk)=>ctl.k=='num'||gk=='recta'||ctl.b.length>1;
function legend(c,g,gk,t){const ctl=G[gk].ctl,P=g.P.filter(p=>p.pl.loc);rr(c,0,783,W,117,0,INK);
 if(ctl.k=='num'||gk=='recta'){const w=min(360,1560/P.length);P.forEach((p,i)=>{const x=800+(i-(P.length-1)/2)*w;rr(c,x-w/2+8,792,w-16,98,22,'#3a2860');chr(c,p.ch,x-w/2+56,884,.6,{shadow:0});const l=p.pl.lc;if(ctl.k=='num'){txt(c,l?.v||0,x+34,842,62,'#ffc62b')}else{const a=x-w/2+110,b=w-150;rr(c,a,836,b,12,6,'#fff');rr(c,a+b/2-2,828,4,28,2,'#8d82a3');ell(c,a+b*(l?.v??.5),842,17,17,p.col)}});return}
 const S=[...new Set(P.map(p=>p.pl.loc))].filter(k=>k!='mouse').sort(),Z=ctl.b.map((z,i)=>[z,i]).filter(([z])=>z.k!==-1);if(!S.length){txt(c,L('rataz'),800,842,34,'#fff',{f2:1,max:1500});return}
 const cw=Z.length>6?74:96,tw=S.length*(96+Z.length*cw)+(S.length-1)*40,s=min(1,1570/tw);c.save();c.translate(800-tw*s/2,842);c.scale(s,s);let x=0;for(const k of S){devic(c,k,x+42,0,76,'#fff');x+=96;const B=BIND(ctl,k);for(const[z,i]of Z){rr(c,x+3,-49,cw-6,98,16,z.col);z.ic?ico(c,z.ic,x+cw/2,-24,38,z.ink):txt(c,LB(z.lab),x+cw/2,-24,30,z.ink,{max:cw-14});if(B[i]?.length)gly(c,k,B[i][0],x+cw/2,22,42);x+=cw}x+=40}c.restore()}
