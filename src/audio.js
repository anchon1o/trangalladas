/* ===== SON ===== muiñeira de recreativa e efectos, todo sintetizado */
const AU={on:true,mus:null,
 go(){if(!this.c){try{this.c=new(window.AudioContext||window.webkitAudioContext)();this.m=this.c.createGain();this.m.connect(this.c.destination);this.m.gain.value=.7;const b=this.c.createBuffer(1,this.c.sampleRate,this.c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b}catch{return}}this.c.resume?.();},
 osc(f,t,d,v,ty='square',f2){if(!this.c||!this.on)return;const o=this.c.createOscillator(),g=this.c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(this.m);o.start(t);o.stop(t+d+.02)},
 noi(t,d,v,f=1500,ty='bandpass',f2){if(!this.c||!this.on)return;const s=this.c.createBufferSource(),g=this.c.createGain(),q=this.c.createBiquadFilter();s.buffer=this.nb;q.type=ty;q.frequency.setValueAtTime(f,t);if(f2)q.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q);q.connect(g);g.connect(this.m);s.start(t,Math.random()*.5);s.stop(t+d)},
 fx(k){if(!this.c||!this.on)return;const t=this.c.currentTime,o=this.osc.bind(this),n=this.noi.bind(this);({
  tap:()=>o(620+Math.random()*120,t,.06,.09,'triangle'),ok:()=>{o(784,t,.09,.13);o(1175,t+.08,.16,.13)},bad:()=>o(190,t,.3,.17,'sawtooth',85),pop:()=>o(300,t,.12,.2,'sine',800),
  win:()=>[587,740,880,1175].forEach((f,i)=>o(f,t+i*.07,.2,.12)),boom:()=>{n(t,.5,.55,900,'lowpass',90);o(140,t,.4,.4,'sine',40)},jump:()=>o(260,t,.16,.08,'square',620),whip:()=>n(t,.13,.22,900,'bandpass',3200),
  whis:()=>{o(2100,t,.16,.06,'sine',2350);n(t,.14,.04,2300)},splash:()=>n(t,.6,.4,1800,'lowpass',250),bump:()=>{o(170,t,.12,.3,'sine',70);n(t,.06,.15,600)},fall:()=>o(900,t,.7,.12,'triangle',120),hm:()=>o(170,t,.3,.17,'triangle',250),
  go:()=>o(1175,t,.25,.15),tic:()=>o(587,t,.12,.15),rul:()=>o(440+Math.random()*300,t,.05,.07)})[k]?.()},
 note(f,d){if(this.c){const t=this.c.currentTime;this.osc(f,t,d,.2,'triangle');this.osc(f*2,t,d*.6,.05,'square')}},
 /* re maior, 6/8: oito compases */
 MEL:[69,66,69,74,73,71, 69,66,62,66,67,69, 73,71,69,64,66,67, 69,67,64,61,64,67, 66,62,66,69,66,69, 71,67,71,74,71,74, 73,71,69,67,64,61, 62,66,69,74,0,0],
 BAS:[38,38,45,45,38,43,45,38],ACO:[[62,66,69],[62,66,69],[61,64,69],[61,64,69],[62,66,69],[62,67,71],[61,64,67],[62,66,69]],
 play(sp){if(!this.c)return;if(this.mus==sp)return;this.mus=sp;if(!sp){clearInterval(this.iv);return}if(!this.nt||this.nt<this.c.currentTime){this.nt=this.c.currentTime+.08;this.k=0}clearInterval(this.iv);
  this.iv=setInterval(()=>{const c=this.c;if(this.nt<c.currentTime-.5)this.nt=c.currentTime+.05;while(this.nt<c.currentTime+.16){const k=this.k%48,b=k/6|0,e=k%6,d=1/this.mus,f=m=>440*2**((m-69)/12),ro=(this.k/48|0)%4;
   const m=this.MEL[k];if(m&&ro!=2)this.osc(f(m+(ro==3?12:0)),this.nt,d*.95,ro==3?.022:.032,'square');
   if(e==0||e==3)this.osc(f(this.BAS[b]+(e?7:0)),this.nt,d*2,.13,'triangle');if(e==2||e==5)for(const q of this.ACO[b])this.osc(f(q),this.nt,d*.7,.016,'square');
   if(e==0||e==3)this.noi(this.nt,.05,.09,220,'lowpass');if(e!=1&&e!=4)this.noi(this.nt,.03,e==2||e==5?.05:.02,6500,'highpass');this.nt+=d;this.k++}},40)}
};
