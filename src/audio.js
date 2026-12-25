/* ===== SON ===== muiñeira de recreativa e efectos, todo sintetizado */
const AU={on:true,mus:null,
 go(){if(!this.c){try{this.c=new(window.AudioContext||window.webkitAudioContext)();this.m=this.c.createGain();const k=this.c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=8;k.attack.value=.003;k.release.value=.16;this.m.connect(k);k.connect(this.c.destination);this.m.gain.value=.95;const b=this.c.createBuffer(1,this.c.sampleRate,this.c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b}catch{return}}this.c.resume?.();},
 osc(f,t,d,v,ty='square',f2){if(!this.c||!this.on)return;const o=this.c.createOscillator(),g=this.c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(this.m);o.start(t);o.stop(t+d+.02)},
 noi(t,d,v,f=1500,ty='bandpass',f2){if(!this.c||!this.on)return;const s=this.c.createBufferSource(),g=this.c.createGain(),q=this.c.createBiquadFilter();s.buffer=this.nb;q.type=ty;q.frequency.setValueAtTime(f,t);if(f2)q.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q);q.connect(g);g.connect(this.m);s.start(t,Math.random()*.5);s.stop(t+d)},
 fx(k){if(!this.c||!this.on)return;const t=this.c.currentTime,l=this.lf||(this.lf={});if(t-(l[k]||-1)<.045)return;l[k]=t;const o=this.osc.bind(this),n=this.noi.bind(this);({
  tap:()=>o(620+Math.random()*120,t,.06,.09,'triangle'),ok:()=>{o(784,t,.09,.13);o(1175,t+.08,.16,.13)},bad:()=>o(190,t,.3,.17,'sawtooth',85),pop:()=>o(300,t,.12,.2,'sine',800),
  win:()=>[587,740,880,1175].forEach((f,i)=>o(f,t+i*.07,.2,.12)),boom:()=>{n(t,.5,.55,900,'lowpass',90);o(140,t,.4,.4,'sine',40)},jump:()=>o(260,t,.16,.08,'square',620),whip:()=>n(t,.13,.22,900,'bandpass',3200),
  whis:()=>{o(2100,t,.16,.06,'sine',2350);n(t,.14,.04,2300)},splash:()=>n(t,.6,.4,1800,'lowpass',250),bump:()=>{o(170,t,.12,.3,'sine',70);n(t,.06,.15,600)},fall:()=>o(900,t,.7,.12,'triangle',120),hm:()=>o(170,t,.3,.17,'triangle',250),
  pand:()=>{n(t,.12,.4,420,'bandpass');n(t,.16,.13,7500,'highpass')},
  /* pandeireta: pum, a palma no coiro (seco e con corpo, non un bombo); chin, varias ferreñas que baten case á vez */
  pum:()=>{o(232,t,.17,.34,'triangle',176);o(395,t,.08,.12,'sine',330);n(t,.035,.34,1250);n(t+.014,.1,.05,8200,'highpass')},
  palma:()=>{n(t,.02,.5,1500);n(t+.012,.09,.42,1150,'bandpass');n(t+.02,.05,.14,3200)},
  chin:()=>{[0,.016,.039,.066].forEach((q,i)=>n(t+q,.075+.02*i,[.17,.13,.12,.09][i],6600+i*900,'highpass'));[5150,6480,7930].forEach((f,i)=>o(f,t+i*.013,.16,.016,'sine'))},
  go:()=>o(1175,t,.25,.15),tic:()=>o(587,t,.12,.15),rul:()=>o(440+Math.random()*300,t,.05,.07)})[k]?.()},
 note(f,d){if(this.c){const t=this.c.currentTime;/* case un ton puro: con tantos harmónicos custaba saber cal era a nota */this.osc(f,t,d,.3,'sine');this.osc(f*2,t,d*.5,.03,'sine')}},
 /* once pezas de oito compases; n = pasos por compás, v = velocidade relativa, b/a = pasos de baixo e acorde */
 TUN:[
  {nome:'muiñeira',n:6,v:1,b:[0,3],a:[2,5],mel:[69,66,69,74,73,71, 69,66,62,66,67,69, 73,71,69,64,66,67, 69,67,64,61,64,67, 66,62,66,69,66,69, 71,67,71,74,71,74, 73,71,69,67,64,61, 62,66,69,74,0,0],
   bas:[38,38,45,45,38,43,45,38],aco:[[62,66,69],[62,66,69],[61,64,69],[61,64,69],[62,66,69],[62,67,71],[61,64,67],[62,66,69]]},
  {nome:'charanga',n:8,v:.98,b:[0,4],a:[2,6],mel:[67,0,71,0,74,0,71,74, 76,74,71,0,67,0,71,0, 72,0,76,0,79,0,76,72, 74,0,78,0,81,0,78,0, 79,78,76,74,71,0,74,0, 76,0,74,71,67,0,71,0, 72,0,76,74,72,0,67,0, 74,72,69,66,69,0,74,0],
   bas:[43,43,36,38,43,40,36,38],aco:[[62,67,71],[62,67,71],[64,67,72],[62,66,69],[62,67,71],[64,67,71],[64,67,72],[60,66,69]]},
  {nome:'romaría en menor',n:8,v:.94,b:[0,4],a:[2,6],mel:[69,71,72,0,76,0,72,0, 77,76,74,72,71,0,69,0, 68,71,74,0,76,0,74,71, 77,76,74,71,68,0,71,0, 72,0,76,0,81,0,76,0, 77,79,77,74,69,0,74,0, 76,74,71,68,71,0,74,0, 72,71,69,0,69,0,0,0],
   bas:[45,45,40,40,45,38,40,45],aco:[[60,64,69],[60,64,69],[62,64,68],[62,64,68],[60,64,69],[62,65,69],[62,64,68],[60,64,69]]},
  {nome:'valse tolo',n:6,v:.92,b:[0],a:[2,4],mel:[72,0,69,0,65,0, 69,0,72,0,77,0, 76,0,74,0,72,0, 70,0,67,0,64,0, 74,0,70,0,74,77, 77,0,72,0,69,0, 70,69,67,0,64,0, 65,0,69,0,72,0],
   bas:[41,41,36,36,46,41,36,41],aco:[[60,65,69],[60,65,69],[60,64,70],[60,64,70],[62,65,70],[60,65,69],[60,64,70],[60,65,69]]},
  {nome:'pasodobre',n:8,v:.9,b:[0,4],a:[2,3,6],mel:[71,0,76,0,77,76,74,0, 72,0,77,0,79,77,76,0, 76,74,72,71,68,0,71,0, 64,68,71,74,76,0,0,0, 72,0,76,0,81,0,79,77, 79,77,76,74,71,0,74,0, 77,76,74,72,69,0,72,0, 71,72,71,68,64,0,0,0],
   bas:[40,41,40,40,45,43,41,40],aco:[[59,64,68],[60,65,69],[59,64,68],[59,64,68],[60,64,69],[59,62,67],[60,65,69],[59,64,68]]},
  {nome:'surf',n:8,v:1.04,b:[0,4],a:[2,3,6],mel:[69,69,72,69,76,0,74,72, 69,69,72,69,64,0,0,0, 65,65,69,65,72,0,71,69, 65,65,69,72,77,0,0,0, 74,74,77,74,81,0,79,77, 74,0,77,0,76,74,72,0, 71,71,74,71,76,0,74,71, 68,71,74,76,0,0,0,0],
   bas:[45,45,41,41,38,38,40,40],aco:[[60,64,69],[60,64,69],[60,65,69],[60,65,69],[62,65,69],[62,65,69],[59,64,68],[59,64,68]]},
  {nome:'polca',n:8,v:1.05,b:[0,4],a:[2,6],mel:[76,0,79,0,76,72,67,0, 74,0,77,0,74,71,67,0, 71,72,74,77,76,74,71,0, 72,0,76,0,79,0,0,0, 81,0,77,0,81,77,72,0, 79,0,76,0,79,76,72,0, 74,76,77,74,71,67,69,71, 72,0,67,0,72,0,0,0],
   bas:[36,43,43,36,41,36,43,36],aco:[[60,64,67],[59,65,67],[59,65,67],[60,64,67],[60,65,69],[60,64,67],[59,65,67],[60,64,67]]},
  {nome:'habanera',n:8,v:.86,b:[0,4],a:[3,6],mel:[69,0,0,74,0,73,74,77, 76,0,74,0,69,0,0,0, 70,0,0,74,0,72,70,69, 69,0,65,0,62,0,0,0, 64,0,0,67,0,69,70,73, 76,0,74,0,73,0,0,0, 73,0,76,0,79,0,76,73, 74,0,69,0,62,0,0,0],
   bas:[38,38,43,38,45,45,45,38],aco:[[62,65,69],[62,65,69],[62,67,70],[62,65,69],[61,64,67],[61,64,67],[61,64,67],[62,65,69]]},
  {nome:'boogie',n:8,v:1,b:[0,2,4,6],a:[3,7],mel:[67,0,70,71,74,0,71,67, 76,74,71,67,70,71,67,0, 72,0,75,76,79,0,76,72, 81,79,76,72,75,76,72,0, 74,0,74,76,74,71,67,0, 74,0,78,0,81,78,74,72, 72,76,79,76,75,72,70,0, 71,67,70,71,67,0,0,0],
   bas:[43,43,36,36,43,38,36,43],aco:[[65,67,71],[65,67,71],[64,67,70],[64,67,70],[65,67,71],[66,69,72],[64,67,70],[65,67,71]]},
  {nome:'ska',n:8,v:.97,b:[0,4],a:[1,3,5,7],mel:[78,0,0,76,74,0,69,0, 74,0,0,73,71,0,66,0, 71,0,74,0,79,0,78,76, 76,0,73,0,69,0,0,0, 78,0,78,79,81,0,78,0, 78,0,76,74,71,0,74,0, 79,0,78,0,74,0,71,0, 76,0,73,0,69,0,73,0],
   bas:[38,35,43,45,38,35,43,45],aco:[[62,66,69],[62,66,71],[62,67,71],[61,64,69],[62,66,69],[62,66,71],[62,67,71],[61,64,69]]},
  {nome:'xota',n:6,v:1.08,b:[0],a:[2,4],mel:[67,0,72,0,76,0, 79,0,76,0,72,0, 77,0,74,0,71,0, 74,77,74,71,67,0, 71,0,74,0,77,0, 79,77,74,0,71,0, 72,74,76,0,79,0, 76,0,72,0,0,0],
   bas:[36,36,43,43,43,43,36,36],aco:[[60,64,67],[60,64,67],[59,65,67],[59,65,67],[59,65,67],[59,65,67],[60,64,67],[60,64,67]]}],
 /* un paso dunha peza nun instante exacto do reloxo de audio; lead: nota que toca golpear */
 paso(S,k,at,d,lead){const b=(k/S.n|0)%8,e=k%S.n,f=m=>440*2**((m-69)/12),m=S.mel[k%(S.n*8)],bi=S.b.indexOf(e);if(lead){this.osc(f(lead),at,d*1.5,.075,'square');this.osc(f(lead+12),at,d*.8,.03,'triangle')}else if(m)this.osc(f(m),at,d*.8,.012,'square');
  if(bi>=0){this.osc(f(S.bas[b]+(bi?7:0)),at,d*2,.17,'triangle');this.noi(at,.09,.3,150,'lowpass')}if(S.a.includes(e))for(const q of S.aco[b])this.osc(f(q),at,d*.8,.024,'square');this.noi(at,.03,S.a.includes(e)?.07:.025,6500,'highpass')},
 tn:0,tune(i){if(i==this.tn)return;this.tn=i;this.k=0},
 play(sp){if(!this.c)return;if(this.mus==sp)return;this.mus=sp;if(!sp){clearInterval(this.iv);return}if(!this.nt||this.nt<this.c.currentTime){this.nt=this.c.currentTime+.08;this.k=0}clearInterval(this.iv);
  this.iv=setInterval(()=>{const c=this.c;if(this.nt<c.currentTime-.5)this.nt=c.currentTime+.05;while(this.nt<c.currentTime+.16){const S=this.TUN[this.tn],N=S.n*8,k=this.k%N,b=k/S.n|0,e=k%S.n,d=1/(this.mus*S.v),f=m=>440*2**((m-69)/12),ro=(this.k/N|0)%4,m=S.mel[k];
   if(m&&ro!=2)this.osc(f(m+(ro==3&&m<77?12:0)),this.nt,d*.95,ro==3?.022:.032,'square');const bi=S.b.indexOf(e);if(bi>=0){this.osc(f(S.bas[b]+(bi?7:0)),this.nt,d*2,.13,'triangle');this.noi(this.nt,.05,.09,220,'lowpass')}
   if(S.a.includes(e))for(const q of S.aco[b])this.osc(f(q),this.nt,d*.7,.016,'square');if(bi>=0||S.a.includes(e))this.noi(this.nt,.03,bi>=0?.02:.05,6500,'highpass');this.nt+=d;this.k++}},40)}
};
