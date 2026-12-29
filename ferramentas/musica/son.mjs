// toca as notas cun banco de instrumentos gravados (MuseScore General, licenza MIT) e garda cada grupo por separado. uso: node son.mjs entrada.json saída.f32
import {BasicSoundBank,SoundBankLoader,SpessaSynthProcessor} from 'spessasynth_core';import fs from 'fs';
await BasicSoundBank.ready;const B=fs.readFileSync(process.env.BANCO),sr=44100;const sp=new SpessaSynthProcessor(sr,{eventsEnabled:false,enableEffects:true});await sp.processorInitialized;
sp.soundBankManager.addSoundBank(SoundBankLoader.fromArrayBuffer(B.buffer.slice(B.byteOffset,B.byteOffset+B.length)),'gm');
const L=JSON.parse(fs.readFileSync(process.argv[2]));
for(const J of L){const N=Math.round(J.dur*sr),pre=Math.min(N,sr*5);const F=fs.openSync(J.saida,'w');
 for(const g of ['l','b','c','d']){sp.stopAllChannels?.(true);sp.resetAllControllers?.();{const z=new Float32Array(128);for(let k=0;k<1000;k++)sp.process(z,z)}
  const ch=new Map();let n=0;const E=[];
  for(const[t,d,p,no,v]of J.g[g]){const k=JSON.stringify(p);if(!ch.has(k)){let c=n++;if(c==9)c=n++;const dr=p[0]=='D';if(dr)c=9;ch.set(k,c);const[bk,pr]=dr?[0,p[1]]:Array.isArray(p[0])?p[0]:[0,p[0]];const X=J.fx[k]||{};sp.controllerChange(c,0,bk);sp.programChange(c,pr);sp.controllerChange(c,7,100);sp.controllerChange(c,11,127);sp.controllerChange(c,10,X.pan??64);sp.controllerChange(c,91,X.rev??40);sp.controllerChange(c,93,X.cho??0);sp.controllerChange(c,73,X.at??64)}
   const c=ch.get(k);for(const q of[0,1,2]){const a=Math.round(t*sr)+q*N-(N-pre),b=a+Math.round(d*sr);if(a>=0&&a<N+pre-10){E.push([a,1,c,no,v]);E.push([Math.max(a+400,b-(b-a>3000?120:0)),0,c,no])}}}
  E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const T=N+pre,l=new Float32Array(T),r=new Float32Array(T);let i=0,k=0;while(i<T){while(k<E.length&&E[k][0]<=i){const e=E[k++];e[1]?sp.noteOn(e[2],e[3],e[4]):sp.noteOff(e[2],e[3])}const q=Math.min(128,T-i,k<E.length?Math.max(1,E[k][0]-i):128);sp.process(l,r,i,q);i+=q}
  const o=new Float32Array(N*2);for(let j=0;j<N;j++){o[2*j]=l[pre+j];o[2*j+1]=r[pre+j]}fs.writeSync(F,Buffer.from(o.buffer))}
 fs.closeSync(F);console.log(J.id)}
process.exit(0)
