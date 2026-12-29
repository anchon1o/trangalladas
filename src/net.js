/* ===== CONEXIÓN =====
 Tele e mandos fálanse con mensaxes pequenas. Catro vías coa mesma interface:
  Loop  (todo nunha pantalla) · BC (?local, varias lapelas do mesmo navegador)
  Room  (dentro de Claude) · Supa (web real: Supabase Realtime para atoparse e WebRTC directo para xogar) */
const SUPA_URL='https://pmvbllviitutbnoqpnrs.supabase.co',SUPA_KEY='sb_publishable_TV9NN3ZpxWjBNnOTqs9-lw_jgS5EZff';
const QP=new URLSearchParams(location.search),now=()=>performance.now()/1000;
const WHERE=QP.has('local')?'bc':(window.claude&&window.claude.use)?'room':'supa';
const loadJS=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=ko;document.head.append(s)});
let _sb;async function sbc(){if(_sb)return _sb;if(!window.supabase)await loadJS('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
 return _sb=window.supabase.createClient(SUPA_URL,SUPA_KEY,{auth:{persistSession:false},realtime:{params:{eventsPerSecond:40}}})}
let _rm;const room=async()=>_rm||(_rm=await window.claude.use('room'));

function loopNet(){const h={hz:30,to:(pid,m)=>p.onmsg&&setTimeout(()=>p.onmsg(m)),close(){}},p={hz:()=>30,send:m=>setTimeout(()=>h.onmsg('solo',m)),close(){}};return{h,p}}

async function hostNet(code,on){
 if(WHERE=='bc'){const b=new BroadcastChannel('tg_'+code);b.onmessage=e=>{if(e.data.f)on(e.data.f,e.data.m)};return{to:(pid,m)=>b.postMessage({to:pid,m}),close:()=>b.close()}}
 if(WHERE=='room'){const r=await room();if(!r)throw 0;const q=await r.join('tg-'+code.toLowerCase());q.on('m',e=>{const d=e.data;if(d&&typeof d.f=='string'&&!e.sameTab)on(d.f,d.m)});return{to:(pid,m)=>q.emit('m',{to:pid,m}).catch(()=>{}),close:()=>q.leave()}}
 const sb=await sbc(),C=new Map,mk=pid=>{let s=C.get(pid);if(s){s.say({a:'ok'});return}
  s={ch:sb.channel('tg_'+code+'_'+pid,{config:{broadcast:{self:false}}}),rdy:0,say(m){if(s.rdy)s.ch.send({type:'broadcast',event:'h',payload:m})}};C.set(pid,s);
  s.ch.on('broadcast',{event:'p'},async({payload:m})=>{if(m.a=='rtc'){try{s.pc?.close();s.dc=null;const pc=s.pc=new RTCPeerConnection(RTC);pc.ondatachannel=e=>{const d=e.channel;if(d.label!='m'){d.onopen=()=>s.dc=d;d.onclose=()=>{if(s.dc==d)s.dc=null}}d.onmessage=v=>{if(v.data=='k')return;try{on(pid,JSON.parse(v.data))}catch{}}};await pc.setRemoteDescription(m.d);await pc.setLocalDescription();await gath(pc);s.say({a:'rtc',d:pc.localDescription.toJSON()})}catch(e){}}else on(pid,m)}).subscribe(st=>{if(st=='SUBSCRIBED'){s.rdy=1;s.say({a:'ok'})}})};
 const lob=sb.channel('tg_'+code,{config:{broadcast:{self:false}}});lob.on('broadcast',{event:'hi'},({payload})=>{if(typeof payload?.pid=='string'&&payload.pid.length<20&&(C.has(payload.pid)||C.size<24))mk(payload.pid)});
 await new Promise((ok,ko)=>{const t=setTimeout(ko,9000);lob.subscribe(s=>{if(s=='SUBSCRIBED'){clearTimeout(t);ok()}})});
 return{to:(pid,m)=>{const s=C.get(pid);if(!s)return;if(s.dc?.readyState=='open')s.dc.send(JSON.stringify(m));else s.say(m)},close(){C.forEach(s=>{s.pc?.close();sb.removeChannel(s.ch)});sb.removeChannel(lob)},direct:pid=>C.get(pid)?.dc?.readyState=='open'}}
const RTC={iceServers:[{urls:'stun:stun.l.google.com:19302'}]};
const gath=pc=>new Promise(ok=>{if(pc.iceGatheringState=='complete')return ok();const t=setTimeout(ok,1200);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState=='complete'){clearTimeout(t);ok()}}});

async function padNet(code,pid,on,st){
 if(WHERE=='bc'){const b=new BroadcastChannel('tg_'+code);b.onmessage=e=>{if(e.data.to==pid)on(e.data.m)};setTimeout(()=>st('on'));return{hz:()=>30,send:m=>b.postMessage({f:pid,m}),close:()=>b.close()}}
 if(WHERE=='room'){const r=await room();if(!r)throw 0;const q=await r.join('tg-'+code.toLowerCase());q.on('m',e=>{if(e.data&&e.data.to==pid)on(e.data.m)});setTimeout(()=>st('on'));return{hz:()=>10,send:m=>q.emit('m',{f:pid,m}).catch(()=>{}),close:()=>q.leave()}}
 const sb=await sbc();let ok=0,dc=null,dm=null,pc,dead=0;const ch=sb.channel('tg_'+code+'_'+pid,{config:{broadcast:{self:false}}}),lob=sb.channel('tg_'+code,{config:{broadcast:{self:false}}}),say=m=>ch.send({type:'broadcast',event:'p',payload:m});
 let nr=0;const rtc=async()=>{if(dead||dc||nr++>6)return;clearTimeout(rtc.t);rtc.t=setTimeout(rtc,7000);try{pc?.close();pc=new RTCPeerConnection(RTC);const d=pc.createDataChannel('x'),e=pc.createDataChannel('m',{ordered:false,maxRetransmits:0});e.onopen=()=>dm=e;e.onclose=()=>{if(dm==e)dm=null};d.onopen=()=>{dc=d;nr=0;clearTimeout(rtc.t)};d.onclose=()=>{if(dc==d){dc=null;rtc.t=setTimeout(rtc,1500)}};d.onmessage=v=>{try{on(JSON.parse(v.data))}catch{}};await pc.setLocalDescription();await gath(pc);if(!dead)say({a:'rtc',d:pc.localDescription.toJSON()})}catch{}};
 ch.on('broadcast',{event:'h'},({payload:m})=>{if(m.a=='ok'){if(!ok){ok=1;clearInterval(iv);sb.removeChannel(lob);st('on');rtc()}}else if(m.a=='rtc'){if(pc?.signalingState=='have-local-offer')pc.setRemoteDescription(m.d).catch(()=>{})}else on(m)});
 let a=0,b=0;const hi=()=>{if(a&&b&&!ok)lob.send({type:'broadcast',event:'hi',payload:{pid}})};ch.subscribe(s=>{if(s=='SUBSCRIBED'){a=1;hi()}});lob.subscribe(s=>{if(s=='SUBSCRIBED'){b=1;hi()}});const iv=setInterval(hi,1500);
 return{lat(){if(dm?.readyState=='open'&&dm.bufferedAmount<200)dm.send('k')},hz:()=>dc?50:9,direct:()=>!!dc,send:m=>{if(m.w&&dm?.readyState=='open')dm.send(JSON.stringify(m));else if(dc?.readyState=='open')dc.send(JSON.stringify(m));else if(ok)say(m)},close(){dead=1;clearTimeout(rtc.t);clearInterval(iv);pc?.close();sb.removeChannel(ch);if(!ok)sb.removeChannel(lob)}}}
