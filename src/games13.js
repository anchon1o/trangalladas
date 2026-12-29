
/* ===== DÉCIMO TERCEIRA TANDA: deportes e cousas de premer no momento ===== */
/* sae un foguete dunha cor: toca esa cor. Despois van máis rápidos e algúns saen sen cor */
G.foguetes=RX({N:14,bg:'#1c1440',bad:1,bt:[.38,.85],ac:.92,hold:.6,gap:.3,snd:'none',ctl:{o:'h',k:'tap',b:QH()},
 make(g,k){let v;do v=rint(0,3);while(v===g.uv&&Math.random()<.6);g.uv=v;return{v,lead:rnd(.4,1.3),w:max(1,1.7-k*.05),x:rnd(230,1370),in:rnd(-120,120),gr:k>5&&Math.random()<.4?.32:0,sn:0}},
 tick(g,r,u){if(!r.sn&&u>r.lead-r.gr){r.sn=1;g.sfx('whis')}if(r.done&&!r.bo){r.bo=1;g.sfx('boom')}},
 draw(c,g,r,u){for(let i=0;i<60;i++)ell(c,(i*173)%1600,(i*83)%560,2.5,2.5,i%4?'#8d82a3':'#fff');for(let i=0;i<9;i++)rr(c,i*185-20,500+((i*67)%80),150,200,0,'#120c2c');for(let i=0;i<24;i++)rr(c,20+(i*71)%1560,540+(i*37)%90,14,18,2,'#ffc62b66');c.fillStyle='#120c2c';c.fillRect(0,640,W,260);
  if(!r)return;const z=QH()[r.v],s=r.lead-r.gr,q=clamp((((r.done?r.tc-r.t0:u))-s)/(r.w+r.gr)),x=r.x+r.in*q,y=640-470*ease(q*.9+.05);if(u<s){ell(c,r.x,632,10+4*sin(g.t*50),10+4*sin(g.t*40),'#ffc62b');rr(c,r.x-9,610,18,34,4,'#6b658c');return}
  const co=u>=r.lead;if(!r.done){for(let k=1;k<9;k++)ell(c,x-r.in*.012*k+5*sin(g.t*44+k),y+44+k*17,13-k*1.3,13-k*1.3,k%2?'#ffc62b':'#ff7a2f');const f=co?z.col:'#8d82a3';poly(c,[[x-30,y+38],[x-46,y+58],[x-30,y+10]],INK);poly(c,[[x+30,y+38],[x+46,y+58],[x+30,y+10]],INK);rr(c,x-34,y-34,68,80,12,f);poly(c,[[x-34,y-28],[x,y-80],[x+34,y-28]],f);rr(c,x-28,y-30,56,70,9,f);poly(c,[[x-27,y-28],[x,y-70],[x+27,y-28]],f);co?ico(c,z.ic,x,y+6,42,z.ink):txt(c,'?',x,y+6,42,'#fff')}
  else{const e=(g.t-r.tc)/.6;if(e<1)for(const[n,R]of[[22,300],[14,180]])for(let k=0;k<n;k++){const a=k/n*TAU;c.globalAlpha=1-e*e;ell(c,x+cos(a)*R*ease(e),y+sin(a)*R*ease(e)+90*e*e,15*(1-e)+4,15*(1-e)+4,k%3?z.col:'#fff')}c.globalAlpha=1}}});

/* béisbol: o mesmo lanzamento para todos */
G.beisbol={bg:'#4aa85a',T:60,noclock:1,N:9,ctl:{o:'h',k:'tap',b:Z1('#e8382f','circ','batea')},
 init(g){g.P.forEach(p=>p.pts=0);g.ch=pick([...CH.keys()].filter(i=>!g.P.some(p=>p.ch==i)));g.r=0;this.lan(g,1)},
 lan(g,d){const k=g.r,q=k<2?'recta':pick(['recta','recta','lenta','curva','mala']);g.q=q;g.t0=g.t+d+rnd(.2,.9);g.du=q=='lenta'?1.35:q=='recta'?max(.62,.95-k*.03):.95;g.ta=g.t0+g.du;g.rs=0;g.P.forEach(p=>{p.sw=null;p.mood=0});g.fl=[]},
 input(g,p,m){if(p.sw!=null||g.t<g.t0||g.rs)return;p.sw=m.ti;p.st=g.t;g.sfx('whip');const e=abs(m.ti-g.ta);let v=0,s='fstrike';if(g.q=='mala')v=-1;else if(e<.05){v=5;s='fhr'}else if(e<.1){v=3;s='fboa'}else if(e<.165){v=1;s='ftoca'}p.hv=v;p.hs=s},
 upd(g){if(!g.rs&&g.t>g.ta+.24){g.rs=g.t;let b=0;for(const p of g.P){if(p.sw==null){p.hv=g.q=='mala'?1:0;p.hs=g.q=='mala'?'follo':'fstrike'}p.pts=max(0,p.pts+p.hv);p.fx={s:L(p.hs)+(p.hv>0?' +'+p.hv:p.hv<0?' −1':''),t:g.t,c:p.hv>0?'#7dff9b':'#ffe14a'};p.mood=p.hv>2?'win':p.hv>0?'ok':'sad';if(p.sw!=null&&p.hv>0)g.fl.push({p,v:p.hv,t:g.t,a:rnd(-.12,.12)});b=max(b,p.sw!=null?p.hv:0)}if(b){g.sfx('bump');b>4&&g.sfx('win')}}
  if(g.rs&&g.t>g.rs+1.7){if(++g.r>=this.N)return g.end();this.lan(g,.7)}g.P.forEach(p=>p.score=p.pts)},
 bot(g,p){if(p.br!==g.t0){p.br=g.t0;p.bg=g.q=='mala'?Math.random()<.35:Math.random()<.93;p.bd=(rnd(-.12,.12)+rnd(-.05,.05))/p.sk}if(p.bg&&p.sw==null&&g.t>g.ta+p.bd)this.input(g,p,{ti:g.t})},
 pos(g,t){const u=(t-g.t0)/g.du,x=lerp(330,1180,u);return[x,g.q=='recta'?330+10*sin(u*3):g.q=='lenta'?330-190*sin(clamp(u,0,1.15)*PI):g.q=='curva'?330-130*sin(u*PI)+70*sin(u*TAU):lerp(310,120,u),u]},
 draw(c,g){c.fillStyle='#8fdcf2';c.fillRect(0,0,W,190);for(let i=0;i<40;i++)ell(c,i*42,186+((i*13)%9),26,30,CH[i%16].col);c.fillStyle='#33225a';c.fillRect(0,196,W,26);c.fillStyle='#4aa85a';c.fillRect(0,222,W,700);ell(c,800,520,980,110,'#d99a5a');ell(c,300,486,120,26,'#c78443');
  const thr=g.t>=g.t0,wu=!g.rs&&!thr&&g.t>g.t0-.45;chr(c,g.ch,300,484,1.35,{dir:1,arms:wu?'up':thr&&g.t<g.t0+.3?'push':undefined,mood:'ok',rot:wu?-.2:0});
  c.setLineDash([12,10]);c.strokeStyle='#ffffffcc';c.lineWidth=5;c.strokeRect(1142,250,76,170);c.setLineDash([]);poly(c,[[1140,474],[1220,474],[1220,492],[1180,512],[1140,492]],'#fff');
  const sw=g.P.filter(p=>p.sw!=null).map(p=>p.st).sort((a,b)=>b-a)[0],q=sw?clamp((g.t-sw)/.16):0;c.save();c.translate(1270,430);c.rotate(-.5-1.9*q);rr(c,-13,-190,26,150,13,'#7c3626');rr(c,-10,-187,20,144,10,'#e2a25a');rr(c,-7,-50,14,60,5,'#7c3626');c.restore();
  if(thr&&!(g.rs&&g.fl.length)&&g.t<g.ta+.9){const[x,y,u]=this.pos(g,g.t);for(let i=1;i<5;i++){const[X,Y]=this.pos(g,max(g.t0,g.t-i*.03));c.globalAlpha=.3-i*.06;ell(c,X,Y,22,22,'#fff')}c.globalAlpha=1;ell(c,x,y,25,25,'#fff');ell(c,x,y,21,21,'#fff');for(const d of[-1,1]){c.strokeStyle='#e8382f';c.lineWidth=3;c.beginPath();c.arc(x+d*22,y,16,d>0?2.3:-.8,d>0?4:.8);c.stroke()}if(u<1)ell(c,x,510,16,5,'rgba(36,22,61,.3)')}
  for(const f of g.fl){const u=(g.t-f.t)/1.3;if(u>1)continue;const L2={5:1250,3:760,1:330}[f.v],x=1180-L2*u*(1+f.a),y=330-(f.v==5?560:f.v==3?420:210)*u*(1-u*.7)*1.1+(f.v==5?-60*u:160*u*u);ell(c,x,y,20,20,f.p.col);ell(c,x,y,16,16,f.p.col)}
  for(let i=0;i<this.N;i++)ell(c,800+(i-(this.N-1)/2)*40,252,11,11,i<=g.r?'#ffc62b':'#2f7a3e');row(c,g,{s:1})}};

/* golf: mantén para cargar e solta; a forza sobe e baixa */
G.golf={bg:'#8fdcf2',T:60,noclock:1,N:5,ctl:{o:'v',k:'hold',b:Z1('#2fa553','circ','tensa')},
 init(g){g.P.forEach(p=>p.pts=0);g.r=0;this.fu(g)},
 fu(g){g.t0=g.t;g.d=[620,1050,800,1330,470][g.r]+rnd(-70,70);g.au=g.r>0?[g.d-(g.r%2?300:210),g.d-(g.r%2?150:90)]:null;g.fe=0;g.P.forEach(p=>{p.h=null;p.pw=null;p.la=null;p.mood=0})},
 F:a=>{const u=(max(0,a)/1.5)%2;return u<1?u:2-u},X:v=>150+v*1420,
 input(g,p,m){if(p.pw!=null||g.fe)return;if(m.d){if(p.h==null&&g.t>g.t0+.5)p.h=m.ti}else if(p.h!=null){p.pw=this.F(m.ti-p.h);p.h=null;p.tl=g.t;p.fd=.8+p.pw*.8;g.sfx('whip')}},
 upd(g){for(const p of g.P){if(p.h!=null&&g.t-g.t0>7.5)this.input(g,p,{d:0,ti:g.t});if(p.pw!=null&&p.la==null&&g.t>p.tl+p.fd){p.la=this.X(p.pw);const e=abs(p.la-g.d),w=g.au&&p.la>g.au[0]&&p.la<g.au[1],v=w?0:e<24?5:e<70?3:e<150?2:e<270?1:0;p.pts+=v;p.fx={s:w?L('fauga'):v==5?L('fdentro')+' +5':v?'+'+v:L('flonxe'),t:g.t,c:v?'#7dff9b':'#ffe14a'};p.mood=v>2?'win':v?'ok':'sad';p.wa=w;p.ho=v==5;g.sfx(w?'splash':v==5?'win':'tap')}p.score=p.pts}
  if(!g.fe&&(g.P.every(p=>p.la!=null)||g.t-g.t0>9))g.fe=g.t;if(g.fe&&g.t>g.fe+1.7){if(++g.r>=this.N)return g.end();this.fu(g)}},
 bot(g,p){if(p.br!==g.t0){p.br=g.t0;p.bs=g.t0+rnd(.7,1.4);p.bw=clamp((g.d-150)/1420+rnd(-.075,.075)/p.sk,.05,.99)}if(p.pw==null){if(p.h==null&&g.t>p.bs)this.input(g,p,{d:1,ti:g.t});else if(p.h!=null&&g.t-p.h>=p.bw*1.5)this.input(g,p,{d:0,ti:g.t})}},
 draw(c,g){ell(c,1380,110,70,70,'#fff0a0');nube(c,320,110,1.1,'#fff');nube(c,900,80,.8,'#fff');ell(c,340,520,520,170,'#5fb84a');ell(c,1220,520,620,190,'#55ab45');c.fillStyle='#6cc152';c.fillRect(0,470,W,440);c.fillStyle='#5bb045';for(let i=0;i<8;i+=2)c.fillRect(i*200,470,200,120);if(g.au){const[a,b]=g.au;ell(c,(a+b)/2,506,(b-a)/2+16,26,'#2f7fb8');ell(c,(a+b)/2,503,(b-a)/2,20,'#4fb3e0')}
  for(const[w,q]of[[150,'#a9e06f'],[70,'#c8f089'],[24,'#24163d']])ell(c,g.d,503,w,w>24?20:8,q);limb(c,g.d,500,g.d,340,0,7,'#fff');poly(c,[[g.d,340],[g.d+74+6*sin(g.t*5),362],[g.d,386]],'#e8382f');rr(c,120,488,60,14,6,'#7c3626');
  c.fillStyle='#3f8f3a';c.fillRect(0,590,W,320);const zz=min(1,7/g.n);g.P.forEach(p=>{const x=colx(g,p.i);if(p.pw!=null){let X,Y;if(p.la==null){const u=(g.t-p.tl)/p.fd;X=lerp(150,this.X(p.pw),u);Y=490-(180+190*p.pw)*4*u*(1-u)}else{X=p.la;Y=498}if(!(p.la!=null&&(p.wa||p.ho))){ell(c,X,502,12,4,'rgba(36,22,61,.3)');ell(c,X,Y,17,17,p.col);ell(c,X,Y,13,13,p.col)}}else ell(c,150+p.i*3,484,10,10,p.col);
   const f=p.h!=null?this.F(g.t-p.h):p.pw??0;rr(c,x-70*zz,612,140*zz,28,14,INK);rr(c,x-66*zz,616,132*zz*max(.06,f),20,10,f<.55?'#7dff9b':f<.85?'#ffc62b':'#e8382f')});for(let i=0;i<this.N;i++)ell(c,800+(i-2)*44,46,12,12,i<=g.r?'#ffc62b':'#ffffff88');row(c,g,{s:.95})}};

/* 110 metros valos: correse cara arriba, unha rúa por persoa, vistos de costas */
G.vallas={bg:'#5fb84a',T:38,noclock:1,ctl:{o:'h',k:'tap',b:ZL(['#ff7a2f','pe','corre'],['#2f66e0','up','salta'])},HU:[16,30,44,58,72,86],AI:.56,
 init(g){g.P.forEach(p=>{p.d=0;p.v=0;p.j=-9;p.hi=0;p.w=0;p.lr=-9;p.ko=new Set});g.pl=0;g.sc=26;g.lo=0},
 input(g,p,m){if(p.fin)return;const ar=g.t-p.j<this.AI;if(m.v==0){if(g.t-p.lr<.05||ar)return;p.lr=g.t;p.v=min(13,p.v+1.95)}else if(!ar){p.j=g.t;g.sfx('jump')}},
 upd(g,dt){for(const p of g.P){p.v*=Math.exp(-(p.fin?2.5:1.22)*dt);p.d+=p.v*dt;p.w+=p.v*dt*1.5;const h=this.HU[p.hi];if(h!=null&&p.d>=h){const a=g.t-p.j;if(!(a>.03&&a<this.AI)){p.v*=.3;p.ko.add(p.hi);p.au=g.t;p.fx={s:L('fau'),t:g.t,c:'#ffe14a'};g.sfx('bump');g.buzz(p)}p.hi++}if(!p.fin){p.score=p.d;if(p.d>=100){p.fin=1;p.score=1000-g.t;p.fx={s:++g.pl+'º',t:g.t,c:'#7dff9b'};g.sfx('win');g.pad(p,{done:1})}}}
  const D=g.P.map(p=>p.d),hi=max(...D),lo=min(...D),k=1-Math.exp(-4*dt);g.sc+=(clamp(400/(hi-lo+.01),5,26)-g.sc)*k;g.lo=lo;
  if(g.pl>=max(1,g.n-1)&&!g.fe)g.fe=g.t;if(g.fe&&g.t>g.fe+1.2)g.end()},
 bot(g,p){if(g.t>(p.bt||0)){p.bt=g.t+rnd(.15,.21)/p.sk;this.input(g,p,{v:0})}const h=this.HU[p.hi];if(h!=null&&p.bh!==p.hi&&h-p.d<p.v*.26){p.bh=p.hi;if(Math.random()<.86)this.input(g,p,{v:1})}},
 draw(c,g){const n=g.n,lw=min(190,1500/n),x0=800-n*lw/2,sc=g.sc??26,lo=g.lo||0,Y=d=>770-(d-lo)*sc,s=min(1.02,lw/160),top=lo+790/sc;
  for(let d=Math.floor((lo-8)/5)*5;d<top+5;d+=5)if((d/5)%2==0){c.fillStyle='#56ab43';c.fillRect(0,Y(d+5),W,5*sc)}
  for(let i=0;i<n;i++){c.fillStyle=i%2?'#c8553d':'#d2624a';c.fillRect(x0+i*lw,0,lw+1,900)}
  c.fillStyle='#ffffffcc';for(let i=0;i<=n;i++)c.fillRect(x0+i*lw-3,0,6,900);
  for(let d=0;d<100;d+=10){const y=Y(d);if(y<-20||y>920)continue;c.fillStyle='#ffffff44';c.fillRect(x0,y-2,n*lw,4);if(d&&n<8)for(const x of[x0-52,x0+n*lw+52])txt(c,d,x,y,38,'#ffffffcc')}
  c.fillStyle='#fff';c.fillRect(x0,Y(0)-4,n*lw,9);const q=n*lw/(n*6),fy=Y(100);for(let i=0;i<n*6;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#fff':INK;c.fillRect(x0+i*q,fy-q+j*q,q+.5,q+.5)}
  g.P.forEach((p,i)=>{const x=x0+(i+.5)*lw,y=Y(p.d),hw=lw*.39,H=50*s,hu=k=>{const h=this.HU[k],Yh=Y(h),ko=p.ko.has(k);if(Yh<-60||Yh>960)return;if(ko){rr(c,x-hw,Yh-6,hw*2,18*s,4,INK);rr(c,x-hw+3,Yh-3,hw*2-6,18*s-6,3,'#fff');for(let e=-1;e<2;e++)rr(c,x+e*hw*.6-hw*.14,Yh-3,hw*.28,18*s-6,0,'#e8382f');return}
     c.globalAlpha=.2;rr(c,x-hw,Yh-3,hw*2,9,4,INK);c.globalAlpha=1;for(const e of[-1,1])limb(c,x+e*hw*.84,Yh,x+e*hw*.84,Yh-H,0,7*s,'#4a5468');rr(c,x-hw-3,Yh-H-11*s,hw*2+6,24*s,6,INK);rr(c,x-hw,Yh-H-8*s,hw*2,18*s,4,'#fff');for(let e=-1;e<2;e++)rr(c,x+e*hw*.6-hw*.14,Yh-H-8*s,hw*.28,18*s,0,'#e8382f')};
   for(let k=this.HU.length;k--;)if(this.HU[k]>=p.d)hu(k);
   const a=g.t-p.j,u=a<this.AI?a/this.AI:0,h=u?104*s*4*u*(1-u):0;chr(c,p.ch,x,y,s*(1+.12*h/100),{back:p.fin&&p.v<1?0:1,walk:h?null:p.v>.7?p.w:null,air:h,mood:p.fin?'win':'ok',arms:p.fin||h?'up':undefined});
   for(let k=this.HU.length;k--;)if(this.HU[k]<p.d)hu(k);tag(c,p,x,y+24,24,lw-14);fxd(c,g,p,x,max(60,y-150*s-h*.5))})}};

/* portaminas: clic, clic… e escribe antes de que rompa a mina */
G.portaminas={bg:'#f4e3c1',T:34,ctl:{o:'h',k:'tap',b:ZL(['#ffc62b','dn','clic',INK],['#2f66e0','circ','escribe1'])},
 init(g){g.P.forEach(p=>{p.pts=0;p.q=[];this.no(p)})},no(p){p.L=0;p.vL=0;p.a=rint(4,13)*6;p.b=p.a+(p.pts>5?14:20);p.bk=0},
 input(g,p,m){if(g.t<(p.es||0))return;if(m.v==0){p.L+=6;p.ck=g.t;g.sfx('tic');if(p.L>p.b+3){p.bk=g.t;p.es=g.t+.9;p.pts=max(0,p.pts-1);p.fx={s:L('fcrac')+' −1',t:g.t,c:'#ffe14a'};p.mood='hot';g.sfx('bad');g.buzz(p)}}else if(p.L>=p.a-1){p.pts+=2;p.ok=g.t;p.es=g.t+.75;p.fx={s:'+2',t:g.t,c:'#7dff9b'};p.mood='win';g.sfx('ok')}else{p.es=g.t+.45;p.fx={s:L('fcurta'),t:g.t,c:'#ffe14a'};g.sfx('bad')}},
 upd(g,dt){for(const p of g.P){p.vL+=(p.L-p.vL)*(1-Math.exp(-30*dt));p.score=p.pts;if((p.bk||p.ok)&&g.t>p.es){p.ok=0;p.mood=0;this.no(p)}}},
 bot(g,p){if(g.t<(p.bt||0)||g.t<(p.es||0))return;p.bt=g.t+rnd(.12,.21)/p.sk;if(p.L>=p.a-1){if(Math.random()<.78){p.bt=g.t+rnd(.1,.3);this.input(g,p,{v:1})}else this.input(g,p,{v:0})}else this.input(g,p,{v:0})},
 draw(c,g){for(let y=0;y<14;y++){c.fillStyle='#d9c6a0';c.fillRect(0,60+y*50,W,3)}c.fillStyle='#e8382f66';c.fillRect(60,0,4,740);c.fillStyle='#a5522f';c.fillRect(0,730,W,180);const z=min(1,7/g.n);g.P.forEach(p=>{const x=colx(g,p.i),Y=330,S=2.35,ck=g.t-(p.ck||-9)<.06?14:0,sh=p.bk?5*sin(g.t*60):0,wr=p.ok?26*sin((g.t-p.ok)*24):0;c.save();c.translate(x+sh+wr,0);
   rr(c,-10*z,46+ck,20*z,50,6,'#8d82a3');rr(c,-7*z,49+ck,14*z,44,5,'#8d82a3');rr(c,-36*z,84,72*z,200,16,p.col);rr(c,-30*z,90,60*z,188,12,p.col);rr(c,-30*z,196,60*z,34,0,'rgba(36,22,61,.28)');rr(c,18*z,76,14*z,118,6,'#cfd6e4');poly(c,[[-34*z,278],[34*z,278],[12*z,Y],[-12*z,Y]],'#cfd6e4');poly(c,[[-26*z,280],[26*z,280],[8*z,Y-4],[-8*z,Y-4]],'#cfd6e4');
   if(p.bk){rr(c,-6*z,Y,12*z,30,2,'#3a3654');const u=(g.t-p.bk);c.save();c.translate(30*u,Y+60+700*u*u);c.rotate(u*8);rr(c,-6*z,-30,12*z,60,2,'#3a3654');c.restore()}else rr(c,-6*z,Y,12*z,p.vL*S,2,'#3a3654');c.restore();
   const a=Y+p.a*S-10,b=Y+p.b*S+6,q=p.L>=p.a-1&&!p.bk;c.globalAlpha=.85;rr(c,x-62*z,a,124*z,b-a,10,q?'#7dff9b66':'#ffffff55');c.globalAlpha=1;c.strokeStyle=q?'#2fa553':'#8d82a3';c.lineWidth=6;c.setLineDash([12,8]);c.beginPath();c.roundRect(x-62*z,a,124*z,b-a,10);c.stroke();c.setLineDash([]);limb(c,x-62*z,b+4,x+62*z,b+4,0,8,'#e8382f');
   chr(c,p.ch,x,826,.72*z,{mood:p.mood||'ok',arms:p.mood=='win'?'up':undefined});tag(c,p,x,850,24);txt(c,p.pts,x,884,28,'#fff');fxd(c,g,p,x,300)})}};

Object.assign(TG,{
 foguetes:[['De que cor sae?','Sae un foguete: toca a súa cor canto antes'],['De quin color surt?','Surt un coet: toca el seu color com més aviat millor'],['Zein koloretakoa?','Suziri bat ateratzen da: ukitu haren kolorea lehenbailehen'],['¿De qué color sale?','Sale un cohete: toca su color cuanto antes'],['What colour is it?','A rocket goes up: tap its colour as fast as you can']],
 beisbol:[['Fóra do parque!','Batea cando a bóla entre no cadro. Se vén alta, déixaa pasar'],['Fora del parc!','Bateja quan la bola entri al requadre. Si ve alta, deixa-la passar'],['Zelaitik kanpora!','Jo pilota laukian sartzean. Goitik badator, utzi pasatzen'],['¡Fuera del parque!','Batea cuando la bola entre en el recuadro. Si viene alta, déjala pasar'],['Out of the park!','Swing when the ball enters the box. If it comes high, let it go']],
 golf:[['Buraco nun','Mantén para cargar e solta. Canto máis preto da bandeira, mellor'],['Forat en un','Mantén per carregar i deixa anar. Com més a prop de la bandera, millor'],['Zulo bakarrean','Eduki sakatuta kargatzeko eta askatu. Banderatik hurbil, hobeto'],['Hoyo en uno','Mantén para cargar y suelta. Cuanto más cerca de la bandera, mejor'],['Hole in one','Hold to power up and let go. The closer to the flag, the better']],
 vallas:[['110 metros valos','Toca moitas veces «Corre» para coller velocidade e toca «Salta» en cada valo. No aire non aceleras!'],['110 metres tanques','Toca moltes vegades «Corre» per agafar velocitat i toca «Salta» a cada tanca. A l’aire no acceleres!'],['110 metro hesiak','Ukitu «Korrika» behin eta berriz abiadura hartzeko eta «Salto» hesi bakoitzean. Airean ez duzu azeleratzen!'],['110 metros vallas','Toca muchas veces «Corre» para coger velocidad y toca «Salta» en cada valla. ¡En el aire no aceleras!'],['110 metre hurdles','Tap “Run” again and again to pick up speed and tap “Jump” at each hurdle. You don’t speed up in the air!']],
 portaminas:[['Clic, clic, crac','Saca mina ata a marca e escribe. Se te pasas da raia vermella, rompe'],['Clic, clic, crac','Treu mina fins a la marca i escriu. Si passes de la ratlla vermella, es trenca'],['Klik, klik, krak','Atera mina markaraino eta idatzi. Marra gorritik pasatuz gero, hautsi egiten da'],['Clic, clic, crac','Saca mina hasta la marca y escribe. Si te pasas de la raya roja, se rompe'],['Click, click, crack','Push the lead out to the mark and write. Go past the red line and it snaps']]});
Object.assign(TB,{batea:['Batea!','Bateja!','Jo!','¡Batea!','Swing!'],corre:['Corre! Toca moito','Corre! Toca molt','Korrika! Ukitu asko','¡Corre! Toca mucho','Run! Tap a lot'],clic:['Clic','Clic','Klik','Clic','Click'],escribe1:['Escribe!','Escriu!','Idatzi!','¡Escribe!','Write!']});
Object.assign(T,{fstrike:['Fallo','Error','Huts','Fallo','Miss'],fhr:['Fóra!','Fora!','Kanpora!','¡Fuera!','Out!'],fboa:['Boa!','Bona!','Ona!','¡Buena!','Good one!'],ftoca:['Raspada','Fregada','Ukituta','Rozada','Grazed'],follo:['Bo ollo','Bon ull','Begi ona','Buen ojo','Good eye'],fauga:['Á auga!','A l’aigua!','Uretara!','¡Al agua!','In the water!'],fdentro:['Dentro!','A dins!','Barrura!','¡Dentro!','In!'],flonxe:['Lonxe','Lluny','Urrun','Lejos','Far'],fau:['Au!','Ai!','Ai!','¡Au!','Ow!'],fcrac:['Crac!','Crac!','Krak!','¡Crac!','Crack!'],fcurta:['Curta','Curta','Laburra','Corta','Short']});
/* retirado do sorteo: non convencía a quen non le música */
delete G.dictado;

