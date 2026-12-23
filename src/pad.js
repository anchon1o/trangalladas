/* ===== MANDO ===== as zonas veñen de G[xogo].ctl, as mesmas que pinta a tele */
const $=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const avatar=(cv,ch,o={})=>{const d=min(2,devicePixelRatio||1),w=cv.clientWidth||80,h=cv.clientHeight||80;cv.width=w*d;cv.height=h*d;const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);chr(c,ch,w/2,h*.93,h/(o.arms=='up'?158:140),o)};
class Pad{
 constructor(el,o){this.el=el;this.o=o;this.m={st:'lobby'};this.off=0;this.rtt=9;this.q=0;
  el.innerHTML='<div class="rot"><div class="top"><canvas></canvas><b></b><i></i></div><div class="zs"></div><div class="view"></div></div>';
  [this.rot]=el.children;this.top=this.rot.children[0];this.zs=this.rot.children[1];this.vw=this.rot.children[2];this.pt=new Map;
  const s=this.zs;s.addEventListener('pointerdown',e=>{e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}this.dn(e)});s.addEventListener('pointermove',e=>this.mv(e));for(const k of['pointerup','pointercancel'])s.addEventListener(k,e=>this.up(e));el.addEventListener('contextmenu',e=>e.preventDefault());
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(el);this.iv=setInterval(()=>this.ping(),2000);
  this.av=setInterval(()=>{const c=this.vw.querySelector('canvas');if(c&&this.avo)avatar(c,this.m.ch,this.avo)},50)}
 ping(){this.o.send({a:'ping',t:now(),q:this.q})}
 kill(){clearInterval(this.iv);clearInterval(this.av);this.ro.disconnect()}
 on(m){if(!m)return;if(m.a=='pong'){const t=now(),r=t-m.t;if(r<this.rtt+.004){this.rtt=r;this.off=m.h-(t+m.t)/2}else this.rtt+=.003;return}
  if(m.a=='bz'){navigator.vibrate?.(180);this.el.classList.remove('bz');void this.el.offsetWidth;this.el.classList.add('bz');return}
  if(m.a!='p')return;const o=this.m;this.q=m.q;this.m=m;if(m.g&&(m.rn!=o.rn||m.g!=o.g)){this.nu=1}if(m.st=='play'&&o.st!='play'){this.zero();navigator.vibrate?.(60)}
  if(m.f&&o.f&&o.f.done&&!m.f.done){this.pt.clear();this.held=0}this.draw()}
 zero(){this.n=0;this.lz=-1;this.v=0;this.sent=null;this.held=0;this.pt.clear();this.lab()}
 get live(){return this.m.inG&&this.m.st=='play'&&!this.m.f?.done&&!this.m.f?.out&&!this.m.over}
 get ctl(){return this.m.g&&G[this.m.g]?.ctl}
 fit(){const w=this.el.clientWidth,h=this.el.clientHeight,c=this.zs.hidden?null:this.ctl,L=w>h;let r=0;if(!this.o.solo&&c){if(c.o=='h'&&!L)r=1;if(c.o=='v'&&L&&h<520)r=-1}this.r=r;const s=this.rot.style;s.width=(r?h:w)+'px';s.height=(r?w:h)+'px';s.transform=r==1?'rotate(90deg) translateY(-100%)':r==-1?'rotate(-90deg) translateX(-100%)':'none';this.rot.classList.toggle('wide',(r?h:w)>(r?w:h)*1.05)}
 xy(e){const b=this.el.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,r=this.r,x=r==1?Y:r==-1?b.height-Y:X,y=r==1?b.width-X:r==-1?X:Y,t=this.zs.offsetTop,W=this.zs.clientWidth,H=this.zs.clientHeight;return{x,y:y-t,W,H}}
 zone(p){const b=this.ctl.b,x=p.x/p.W,y=p.y/p.H;let i=b.findIndex(z=>x>=z.x&&x<z.x+z.w+.001&&y>=z.y&&y<z.y+z.h+.001);return i<0?0:i}
 emit(d,now_){if(!this.live)return;this.pend=d;if(now_)return this.fl();if(!this.ft)this.ft=setTimeout(()=>this.fl(),max(0,1000/this.o.hz()-(performance.now()-(this.fs||0))))}
 fl(){clearTimeout(this.ft);this.ft=0;if(!this.pend||!this.live)return;this.fs=performance.now();this.o.send({a:'in',t:now()+this.off,...this.pend});this.pend=null}
 pulse(i){const z=this.zs.children[i];if(!z)return;z.classList.add('on');clearTimeout(z._t);z._t=setTimeout(()=>{if(this.ctl?.k!='hold'||!this.held)z.classList.remove('on')},110)}
 dn(e){const c=this.ctl;if(!c||this.zs.classList.contains('off'))return;const p=this.xy(e),i=this.zone(p),z=c.b[i],k=c.k;navigator.vibrate?.(12);this.pt.set(e.pointerId,{x0:p.x,y0:p.y,s:0});this.pulse(i);
  if(k=='mash'){this.n=(this.n||0)+1;this.emit({n:this.n})}
  if(k=='alt'){if(i!==this.lz){this.lz=i;this.n=(this.n||0)+1;this.emit({n:this.n})}else{const q=this.zs.children[i];q.classList.add('no');setTimeout(()=>q.classList.remove('no'),160)}}
  if(k=='tap')this.emit({v:z.k},1);
  if(k=='num'){this.v=clamp((this.v||0)+z.k,0,99);this.lab();this.emit({v:this.v})}
  if(k=='hold'){this.held=1;this.zs.children[0].classList.add('on');this.emit({d:1},1)}
  if(k=='slide')this.sl(p);if(k=='stick')this.kn(p.x,p.y,p.x,p.y)}
 mv(e){const s=this.pt.get(e.pointerId),c=this.ctl;if(!s||!c)return;const p=this.xy(e),dx=p.x-s.x0,dy=p.y-s.y0;
  if(c.k=='swipe'){this.kn(s.x0,s.y0,p.x,p.y);if(!s.s&&Math.hypot(dx,dy)>34){s.s=1;const v=abs(dx)>abs(dy)?(dx>0?'rt':'lf'):(dy>0?'dn':'up');this.emit({v},1);const g=this.zs.querySelector('.gh');g.innerHTML=svgI(v);g.classList.remove('go');void g.offsetWidth;g.classList.add('go');navigator.vibrate?.(20)}}
  if(c.k=='slide')this.sl(p);if(c.k=='stick'){const l=Math.hypot(dx,dy)||1,m=min(1,l/64);this.emit({x:+(dx/l*m).toFixed(2),y:+(dy/l*m).toFixed(2)});this.kn(s.x0,s.y0,s.x0+dx/l*m*64,s.y0+dy/l*m*64)}}
 up(e){if(!this.pt.delete(e.pointerId))return;const k=this.ctl?.k;if(this.pt.size)return;if(k=='hold'){this.held=0;this.zs.children[0].classList.remove('on');this.emit({d:0},1)}if(k=='stick'){this.emit({x:0,y:0},1);this.kn()}if(k=='swipe')this.kn()}
 sl(p){const x=clamp((p.x/p.W-.1)/.8);this.emit({v:+x.toFixed(3)});this.kn(null,0,(.1+x*.8)*p.W,p.H*.76)}
 kn(x0,y0,x,y){const a=this.zs.querySelector('.kn'),b=this.zs.querySelector('.kb');if(!a)return;a.hidden=x===undefined;b.hidden=x===undefined||x0===null;if(x!==undefined){a.style.transform=`translate(${x}px,${y}px)`;b.style.transform=`translate(${x0}px,${y0}px)`}}
 lab(){const n=this.zs.querySelector('.nu');if(n)n.textContent=this.v||0}
 zones(){const g=this.m.g;if(this.zg===g+LG)return;this.zg=g+LG;const c=this.ctl;this.zs.innerHTML=c.b.map(z=>`<div class="z" style="left:${z.x*100}%;top:${z.y*100}%;width:${z.w*100}%;height:${z.h*100}%;background:${z.col};color:${z.ink}">${c.k=='num'&&z.k==1?'<em class="nu">0</em>':svgI(z.ic)}<span>${LB(z.lab)}</span></div>`).join('')+(['slide','stick','swipe'].includes(c.k)?'<div class="kb" hidden></div><div class="kn" hidden></div>':'')+(c.k=='swipe'?'<div class="gh"></div>':'')+(c.k=='slide'?'<div class="rail"></div>':'');this.zs.dataset.n=c.b.length;this.zero()}
 draw(){const m=this.m,k=CH[m.ch||0],v=this.vw,inP=['intro','count','play'].includes(m.st),show=inP&&m.inG,f=m.f||{};this.el.style.setProperty('--pc',k.col);this.el.style.setProperty('--pi',m.ch==3?INK:'#fff');
  this.top.hidden=m.st=='lobby';this.top.children[1].textContent=m.n||'';this.top.children[2].textContent=m.pts??0;if(!this.top.hidden&&this.tch!==m.ch){this.tch=m.ch;requestAnimationFrame(()=>avatar(this.top.firstChild,m.ch,{shadow:0,t:1}))}
  this.zs.hidden=!show;if(show)this.zones();const off=show&&(f.done||f.out||m.over);this.zs.classList.toggle('off',!!off);this.fit();
  const key=JSON.stringify([m.st,m.g,m.inG,m.rdy,f,m.over,m.ld,m.nr,m.np,m.pos,m.sp,m.add,m.ch,m.n,m.rn,LG]);if(key==this.vk)return;this.vk=key;this.avo=null;v.className='view';v.innerHTML='';const A=(o)=>{this.avo=o},cmd=(c,x)=>()=>{AU.go();this.o.send({a:'cmd',c,v:x})};
  if(m.st=='lobby'){v.classList.add('lob');v.append($(`<button class="who"><canvas></canvas><b></b><small>${L('cambia')}</small></button>`));v.querySelector('b').textContent=m.n;v.firstChild.onclick=()=>this.o.send({a:'ch'});A({mood:'win',arms:'up'});
   if(m.ld){const d=$(`<div class="opt"><div class="seg"><span>${L('rondas')}</span>${[5,10,20].map(n=>`<button data-n="${n}" class="${n==m.nr?'sel':''}">${n}</button>`).join('')}</div><div class="seg"><button class="bm" aria-label="−">${svgI('mi')}</button><span>${L('bot')}</span><button class="bp" aria-label="+">${svgI('pl')}</button></div><button class="big" ${m.np<2?'disabled':''}>${L('comezar')}</button></div>`);d.querySelectorAll('[data-n]').forEach(b=>b.onclick=cmd('nr',+b.dataset.n));d.querySelector('.bm').onclick=cmd('nobot');d.querySelector('.bp').onclick=cmd('bot');d.querySelector('.big').onclick=cmd('start');v.append(d);if(m.np<2)d.append($(`<p>${L('faltan')}</p>`))}else v.append($(`<p class="hint">${L('oteu')}</p>`))}
  else if(m.st=='rul'&&m.sp){v.classList.add('lob');const b=$(`<button class="giro">${svgI('circ')}<span>${L('xira')}</span></button>`);b.onclick=()=>{AU.go();b.disabled=true;navigator.vibrate?.(60);this.o.send({a:'rdy'})};v.append(b)}
  else if(m.st=='intro'&&m.inG){const c=this.ctl,d=$(`<div class="card"><h2>${LGt(m.g,0)}</h2><p>${LGt(m.g,1)}</p><button class="big">${m.rdy?L('agarda'):L('estou')}</button>${m.ld?`<button class="lnk">${L('saltar')}</button>`:''}</div>`);const b=d.querySelector('.big');b.disabled=m.rdy;b.onclick=()=>{AU.go();this.o.send({a:'rdy'})};const s=d.querySelector('.lnk');if(s)s.onclick=cmd('skip');v.append(d);v.classList.add('ic');if(m.rdy)d.classList.add('mini')}
  else if(show){if(off){v.classList.add('msg');v.append($(`<h2>${f.out?L('fora'):L('mira')}</h2>`))}else v.hidden=false,v.classList.add('non')}
  else{v.classList.add('lob');const p=m.pos,big=p&&(m.st!='res'||m.add!==undefined);v.append($(`<div class="who"><canvas></canvas>${big?`<b class="pos">${p}<sup>º</sup></b>`:''}<small>${m.st=='res'?(m.add!==undefined?`+${m.add} ${L('pts')}`:L('mira')):m.st=='board'||m.st=='final'?`${m.pts} ${L('pts')}`:L(m.st=='rul'?'ruleta':'miras')}</small></div>`));A(p==1?{mood:'win',arms:'up'}:{mood:'ok'});
   if(m.st=='final'&&m.ld){const d=$(`<div class="opt"><button class="big">${L('outra')}</button><button class="lnk">${L('volver')}</button></div>`);d.children[0].onclick=cmd('start');d.children[1].onclick=cmd('lobby');v.append(d)}}}
}
