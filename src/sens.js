/* ===== SENSORES DO MÓBIL =====
 Inclinación, axitar e micro. Pídense ao tocar «Estou listo» nos xogos que os usan (G[x].sen).
 Se o móbil non os dá, cada xogo déixase levar co dedo. O son do micro non sae do móbil: só viaxa a altura da nota */
const SE={al:0,el:0,ta:-9,gx:0,gy:0,gz:-1,e:0,t:-9,te:-9,mi:null,
 get ok(){return now()-this.t<1.2},get apu(){return now()-this.ta<1.2},get mov(){return now()-this.te<1.2},
 async pide(q){try{if(q=='mov'){const A=[window.DeviceOrientationEvent,window.DeviceMotionEvent].filter(E=>E?.requestPermission).map(E=>E.requestPermission().catch(()=>0));this.escoita();await Promise.all(A)}if(q=='mic')await this.micro()}catch{}},
 escoita(){if(this.on)return;this.on=1;const R=PI/180;
  /* vector da gravidade no plano da pantalla: x á dereita, y cara arriba. Igual en iPhone ca en Android */
  addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;const b=e.beta*R,g=e.gamma*R;this.gx=cos(b)*sin(g);this.gy=-sin(b);this.gz=-cos(b)*cos(g);this.t=now();/* cara a onde apunta o canto de arriba do móbil: xiro e altura */if(e.alpha!=null){const l=e.alpha*R,q=cos(b);this.al=Math.atan2(sin(l)*q,cos(l)*q);this.el=Math.asin(clamp(sin(b),-1,1));this.ta=now()}});
  addEventListener('devicemotion',e=>{const a=e.acceleration;if(a?.x==null)return;const v=Math.hypot(a.x,a.y,a.z);this.e=max(v,this.e*.86);this.te=now()})},
 async micro(){if(this.mi||this.mp)return;this.mp=1;try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});AU.go();const A=AU.c,n=A.createMediaStreamSource(s),a=A.createAnalyser();a.fftSize=2048;n.connect(a);this.mi={s,n,a,b:new Float32Array(2048),k:Math.max(1,Math.round(A.sampleRate/16000)),r:A.sampleRate}}catch{this.no=1}this.mp=0},
 cala(){if(!this.mi)return;this.mi.n.disconnect();this.mi.s.getTracks().forEach(t=>t.stop());this.mi=null},
 /* altura da voz en semitóns (ou null se non canta) e volume */
 nota(){const m=this.mi;if(!m)return null;if(AU.c&&AU.c.state!='running')AU.c.resume?.().catch(()=>0);m.a.getFloatTimeDomainData(m.b);return PITCH(m.b,m.r,m.k)}};
/* autocorrelación normalizada sobre a onda aliviada */
const PITCH=(b,rate,k)=>{const n=Math.floor(b.length/k),x=new Float32Array(n);let v=0;for(let i=0;i<n;i++){let s=0;for(let j=0;j<k;j++)s+=b[i*k+j];x[i]=s/k;v+=x[i]*x[i]}v=Math.sqrt(v/n);if(v<.012)return{v,n:null};const r=rate/k,lo=Math.floor(r/900),hi=min(Math.ceil(r/75),n>>1),C=[];let mx=0;for(let l=lo;l<=hi;l++){let s=0,e=0;for(let i=0;i<n-l;i++){s+=x[i]*x[i+l];e+=x[i]*x[i]+x[i+l]*x[i+l]}C[l]=e?2*s/e:0;mx=max(mx,C[l])}if(mx<.72)return{v,n:null};/* o primeiro pico case tan alto coma o maior, para non baixar unha oitava */for(let l=lo+1;l<hi;l++)if(C[l]>mx*.92&&C[l]>=C[l-1]&&C[l]>=C[l+1]){const d=C[l-1]-2*C[l]+C[l+1],L2=l+(d?(C[l-1]-C[l+1])/(2*d):0);return{v,n:12*Math.log2(r/L2/440)+69}}return{v,n:null}};
for(const e of['pointerdown','pointerup','touchend'])addEventListener(e,()=>{if(SE.mi&&AU.c&&AU.c.state!='running')AU.c.resume?.().catch(()=>0)},{capture:true,passive:true});
/* só un punteiro que non é dedo (rato): algún xogo de varios dedos deixa cravar os toques */
const RATO=()=>!matchMedia('(any-pointer:coarse)').matches;
Object.assign(Pad.prototype,{
 pzi(){const z=this.ctl?.pz;this.LP={t0:now(),pt:new Map};z?.ini?.(this.LP,this.m.f||{},this)},
 pzl(){if(this.pzr)return;let u=now();const f=()=>{const z=this.ctl?.pz,cv=this.zs.querySelector('.pzc');if(!z||!cv||this.zs.hidden||!this.el.isConnected){this.pzr=0;return}this.pzr=requestAnimationFrame(f);const t=now(),dt=min(.05,t-u);u=t;const d=min(2,devicePixelRatio||1),w=this.zs.clientWidth,h=this.zs.clientHeight;if(!w||!h)return;if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);if(!this.LP)this.pzi();z.d(c,w,h,this.LP,this.m.f||{},this,dt)};this.pzr=requestAnimationFrame(f)},
 pzp(q,e){const z=this.ctl.pz,p=this.xy(e),L=this.LP||(this.pzi(),this.LP);if(q=='dn'){if(this.zs.classList.contains('off'))return;L.pt.set(e.pointerId,p)}else if(!L.pt.has(e.pointerId))return;else if(q=='mv')L.pt.set(e.pointerId,p);else L.pt.delete(e.pointerId);if(this.live)z[q]?.(L,p,e.pointerId,this,this.m.f||{})},
 /* envíos continuos: como moito tantos por segundo como aguante a conexión */
 pza(L,k,s,d){const t=now(),q=max(s,1/this.o.hz())-t+(L[k]||0);if(q>0){/* o derradeiro valor sempre chega, aínda que o dedo quede quedo */if(!L.tz)L.tz=setTimeout(()=>{L.tz=0;if(this.LP===L&&this.live)this.pza(L,k,s,d)},q*1000+4);return false}L[k]=t;clearTimeout(L.tz);L.tz=0;this.emit(d(),1);return true}});
