(function(){
'use strict';
/* ---------- Datos de la tienda: aqui se cambian precios, colores y fotos ---------- */
const WHATSAPP='593992956456';
const PRECIO_PLACA=6, PRECIO_CUENCO={'Pequeño':16,'Mediano':20,'Grande':25}, ENVIO=5, PLACAS_ENVIO_GRATIS=3;
const COLORES={'Blanco':'#F6F7F9','Negro':'#1D1F24','Gris':'#8A9099','Azul':'#1F4FA8','Celeste':'#6CB8EC','Violeta':'#8B63C7','Rosado':'#F290B5','Rojo':'#D22F2A','Naranja':'#F57F20','Amarillo':'#F8C81C','Amarillo fluorescente':'#E3F53A','Verde claro':'#7CCB5C','Verde olivo':'#6B7338','Madera':'#B98351'};
/* Colores disponibles solo para los cuencos (usan mucho mas material que una placa) */
const COLORES_CUENCO=['Blanco','Negro','Gris','Azul','Rojo','Amarillo','Verde olivo'];
/* Fotos reales: poner los archivos en assets/mascotas/ y anotarlos asi: {f:'max.jpg',t:'Max con su placa turquesa'} */
const FOTOS=[{f:'placas-colores.jpg',t:'Placas reales en rojo, azul, naranja, lila y negro, con nombres en relieve'},{f:'placas-mesa.jpg',t:'Placas con los nombres Osa, Nena, Zeus, Dibu y Leo'},{f:'placas-argollas.jpg',t:'Pedido de placas de varios colores listo para entregar'}];
const VIDEO_URL='assets/hero-scrub.mp4', VIDEO_BYTES=6712829, POSTER='assets/hero-poster.jpg', FINAL='assets/hero-final.jpg';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const usd=n=>'$'+n;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Dibujo de la placa ---------- */
let uid=0;const mc=document.createElement('canvas').getContext('2d');
function fit(t,max,size){mc.font='900 '+size+'px Nunito, sans-serif';const w=mc.measureText(t).width;return w>max?size*max/w:size}
function forma(fill,dx,dy,extra){return `<g transform="translate(${dx} ${dy})" fill="${fill}" ${extra||''}><path fill-rule="evenodd" d="M214 78A36 36 0 1 1 286 78A36 36 0 1 1 214 78ZM234 78A16 16 0 1 0 266 78A16 16 0 1 0 234 78Z"/><circle cx="82" cy="126" r="62"/><circle cx="82" cy="226" r="62"/><circle cx="418" cy="126" r="62"/><circle cx="418" cy="226" r="62"/><rect x="82" y="98" width="336" height="156"/></g>`}
const huella=(f,x,y,s)=>`<g fill="${f}" transform="translate(${x} ${y}) scale(${s})"><path d="M0-6C13-6 22 6 22 15C22 25 11 25 0 22C-11 25-22 25-22 15C-22 6-13-6 0-6Z"/><ellipse cx="-24" cy="-7" rx="7" ry="9.500" transform="rotate(-24 -24 -7)"/><ellipse cx="-9" cy="-20" rx="7.500" ry="10.500"/><ellipse cx="9" cy="-20" rx="7.500" ry="10.500"/><ellipse cx="24" cy="-7" rx="7" ry="9.500" transform="rotate(24 24 -7)"/></g>`;
function shade(h,k){const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return '#'+v.map(x=>Math.round(k<0?x*(1+k):x+(255-x)*k).toString(16).padStart(2,'0')).join('')}
function placa(o,atras){
  const id='g'+(++uid),b=o.h1,l=o.h2;
  const madera=o.c1==='Madera'?`<path d="M20 120C140 108 300 140 480 116M20 158C160 176 330 138 480 160M20 200C170 186 320 222 480 198M20 236C150 250 340 226 480 240" fill="none" stroke="${shade(b,-.3)}" stroke-width="5" opacity=".35"/>`:'';
  const rel=(t,x,y,s)=>`<g font-family="Nunito, sans-serif" font-weight="900" font-size="${s.toFixed(1)}" text-anchor="middle"><text x="${x}" y="${y+5}" fill="${shade(b,-.5)}" opacity=".6">${esc(t)}</text><text x="${x}" y="${y+2.5}" fill="${shade(l,-.35)}">${esc(t)}</text><text x="${x}" y="${y}" fill="${l}">${esc(t)}</text></g>`;
  let c;
  if(atras){const a=o.t1||'0990000000',e=o.t2;c=e?rel(a,250,172,fit(a,370,62))+rel(e,250,238,fit(e,370,62)):rel(a,250,205,fit(a,380,74))}
  else{const s=fit(o.n.toUpperCase(),310,104);c=rel(o.n.toUpperCase(),226,176+s*.35,s)+huella(shade(b,-.5),424,241,1.05)+huella(l,424,237,1.05)}
  return `<svg viewBox="0 0 500 330" role="img" aria-label="${atras?'Parte de atrás con los teléfonos':'Placa con el nombre '+esc(o.n)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><pattern id="${id}l" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#fff" stroke-width="1.400" opacity=".13"/><path d="M3.500 0V7" stroke="#000" stroke-width="1.400" opacity=".06"/></pattern><clipPath id="${id}c"><path clip-rule="evenodd" d="M214 78A36 36 0 1 1 286 78A36 36 0 1 1 214 78ZM234 78A16 16 0 1 0 266 78A16 16 0 1 0 234 78Z"/><circle cx="82" cy="126" r="62"/><circle cx="82" cy="226" r="62"/><circle cx="418" cy="126" r="62"/><circle cx="418" cy="226" r="62"/><rect x="82" y="98" width="336" height="156"/></clipPath></defs>${forma(shade(b,-.42),0,13)}${forma(shade(b,-.24),0,6)}${forma(b,0,0)}${madera}<g clip-path="url(#${id}c)"><rect width="500" height="330" fill="url(#${id}l)"/><rect width="500" height="330" fill="url(#${id})"/></g>${c}</svg>`;
}
const lum=h=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(parseInt(h.slice(1,3),16))+.7152*f(parseInt(h.slice(3,5),16))+.0722*f(parseInt(h.slice(5,7),16))};

/* ---------- Muestras de color ---------- */
function muestras(id,val,cb,lista){const box=$('#sw-'+id),lab=$('#n-'+id);
  const pick=n=>{lab.textContent=n;[...box.children].forEach(b=>b.setAttribute('aria-pressed',b.title===n));cb(n)};
  for(const n of lista||Object.keys(COLORES)){const b=document.createElement('button');b.type='button';b.title=n;b.setAttribute('aria-label',n);b.style.background=n==='Madera'?'repeating-linear-gradient(12deg,#B98351 0 5px,#9C6A3C 5px 7px)':COLORES[n];b.onclick=()=>pick(n);box.append(b)}
  pick(val)}

/* ---------- El nombre de la mascota se usa en toda la pagina ---------- */
let mascota='';
function nombre(n){mascota=n.trim();$$('[data-de]').forEach(e=>e.textContent=mascota?'de '+mascota:e.dataset.de)}

/* ---------- Armar placa ---------- */
const P={n:'Luna',t1:'',t2:'',c1:'Rojo',c2:'Blanco',s:'Mediana',q:1};let listo=false;
const pv=()=>({n:P.n||'Luna',t1:P.t1,t2:P.t2,c1:P.c1,h1:COLORES[P.c1],h2:COLORES[P.c2]});
function pintar(){if(!listo)return;$('#front').innerHTML=placa(pv());$('#back').innerHTML=placa(pv(),true);$('#big').innerHTML=placa(pv());
  const a=lum(COLORES[P.c1]),b=lum(COLORES[P.c2]);$('#p-warn').hidden=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=1.7;$('#p-tot').textContent=usd(P.q*PRECIO_PLACA);$('#p-q').textContent=P.q}
const flip=v=>{$('#flip').classList.toggle('b',v);$('#girar').textContent=v?'Ver el nombre':'Ver el otro lado'};
muestras('c1',P.c1,n=>{P.c1=n;pintar()});muestras('c2',P.c2,n=>{P.c2=n;pintar()});listo=true;
$('#p-nombre').oninput=e=>{P.n=e.target.value.trim();flip(false);nombre(P.n);if(!cTocado){$('#c-nombre').value=P.n.slice(0,10);C.n=P.n.slice(0,10);cuenco()}pintar()};
$('#p-t1').oninput=e=>{P.t1=e.target.value.replace(/[^\d+ ]/g,'').trim();flip(true);pintar()};
$('#p-t2').oninput=e=>{P.t2=e.target.value.replace(/[^\d+ ]/g,'').trim();flip(true);pintar()};
$('#girar').onclick=()=>flip(!$('#flip').classList.contains('b'));
$$('[name=ps]').forEach(r=>r.onchange=()=>{P.s=r.value;$('#flip').style.setProperty('--sz',{'Pequeña':.82,'Mediana':.93,'Grande':1}[P.s])});
$$('[data-q]').forEach(b=>b.onclick=()=>{P.q=Math.min(50,Math.max(1,P.q+ +b.dataset.q));pintar()});

/* ---------- Cuenco ---------- */
const C={n:'Luna',c1:'Azul',c2:'Blanco',k:2,s:'Mediano'};let visor=null,cTocado=false;
function cuenco(){if(visor){const b=C.k===2?C.c2:C.c1;visor.set({c1:COLORES[C.c1],c2:COLORES[b],nc:C.k===2?COLORES[b]:shade(COLORES[C.c1],lum(COLORES[C.c1])>.4?-.12:.16),name:C.n||'Luna'})}$('#c-tot').textContent=usd(PRECIO_CUENCO[C.s])}
muestras('b1',C.c1,n=>{C.c1=n;cuenco()},COLORES_CUENCO);muestras('b2',C.c2,n=>{C.c2=n;cuenco()},COLORES_CUENCO);
$('#c-nombre').oninput=e=>{cTocado=true;C.n=e.target.value.trim();cuenco()};
$$('[name=cn]').forEach(r=>r.onchange=()=>{C.k=+r.value;$('#fs-b2').hidden=C.k===1;cuenco()});
$$('[name=cs]').forEach(r=>r.onchange=()=>{C.s=r.value;cuenco()});
function abrirVisor(){const cv=$('#visor');if(visor||!window.VisorCuenco)return;visor=VisorCuenco(cv,{yaw:-Math.PI/2+.32,a0:Math.PI,font:'Nunito'});
  if(!visor){cv.outerHTML='<img src="assets/cuenco.png" alt="Cuenco con huella" style="width:100%">';return}
  cuenco();let x=null;const giro=d=>visor.set({yaw:visor.S.yaw+d});
  cv.onpointerdown=e=>{x=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(x!==null){giro(-(e.clientX-x)*.009);x=e.clientX}};cv.onpointerup=cv.onpointercancel=()=>{x=null};
  cv.onkeydown=e=>{if(e.key==='ArrowLeft')giro(.2);if(e.key==='ArrowRight')giro(-.2)};addEventListener('resize',()=>visor.set({}));window.__visor=visor;
  document.fonts&&document.fonts.load('700 40px Nunito').then(()=>visor.refont())}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();abrirVisor()}},{rootMargin:'500px'}).observe($('#cuenco'));

/* ---------- Pedido ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('space-store-pedido')||'[]')}catch(e){}
if(!Array.isArray(cart))cart=[];
const add=i=>{cart.push(i);ver()};
function cuentas(){const sub=cart.reduce((s,i)=>s+i.p*i.q,0),pl=cart.filter(i=>i.k==='placa').reduce((s,i)=>s+i.q,0);const gratis=pl>=PLACAS_ENVIO_GRATIS;return{sub,pl,env:gratis?0:ENVIO,tot:sub+(gratis?0:ENVIO)}}
function ver(){try{localStorage.setItem('space-store-pedido',JSON.stringify(cart))}catch(e){}
  const c=cuentas();$('#count').textContent=cart.reduce((s,i)=>s+i.q,0);$('#empty').hidden=!!cart.length;$('#sum').hidden=!cart.length;
  $('#cart').innerHTML=cart.map((i,n)=>`<li>${i.k==='placa'?placa(i.v):`<i class="dot" style="background:linear-gradient(${COLORES[i.a]} 58%,${COLORES[i.b]} 58%)"></i>`}<div><b>${i.k==='placa'?'Placa':'Cuenco'} de ${esc(i.n)}</b><small>${esc(i.d)}</small><button type="button" class="rm" data-i="${n}" aria-label="Quitar ${esc(i.n)}">Quitar</button></div><span class="r">${i.q>1?i.q+' x ':''}${usd(i.p)}</span></li>`).join('');
  $('#s-sub').textContent=usd(c.sub);$('#s-env').textContent=c.env?usd(c.env):'Gratis';$('#s-tot').textContent=usd(c.tot);
  const f=PLACAS_ENVIO_GRATIS-c.pl;$('#s-tip').textContent=!cart.length?'':c.env?`Con ${f} placa${f>1?'s':''} más, el envío de todo tu pedido es gratis.`:'Envío gratis por llevar 3 placas o más.'}
$('#cart').onclick=e=>{const b=e.target.closest('.rm');if(b){cart.splice(+b.dataset.i,1);ver()}};
const tel=t=>t.replace(/\D/g,'').length>=9;
$('#f-placa').onsubmit=e=>{e.preventDefault();const ok=$('#p-ok');if(!P.n){ok.textContent='Escribe el nombre de tu mascota.';$('#p-nombre').focus();return}if(!tel(P.t1)||(P.t2&&!tel(P.t2))){ok.textContent='Revisa el teléfono: le faltan números.';$(tel(P.t1)?'#p-t2':'#p-t1').focus();return}
  add({k:'placa',n:P.n,q:P.q,p:PRECIO_PLACA,v:pv(),d:`${P.s}, ${P.c1.toLowerCase()} con letras en ${P.c2.toLowerCase()}. Tel. ${P.t1}${P.t2?' y '+P.t2:''}`});ok.innerHTML=`Lista la placa de ${esc(P.n)}. <a href="#pedido">Ver tu pedido</a>`;P.q=1;pintar()};
$('#f-cuenco').onsubmit=e=>{e.preventDefault();const ok=$('#c-ok');if(!C.n||!$('#c-nombre').value.trim()){ok.textContent='Escribe el nombre de tu mascota.';$('#c-nombre').focus();return}
  add({k:'cuenco',n:C.n,q:1,p:PRECIO_CUENCO[C.s],a:C.c1,b:C.k===2?C.c2:C.c1,d:`${C.s}, ${C.k===2?C.c1.toLowerCase()+' con base y nombre en '+C.c2.toLowerCase():'todo en '+C.c1.toLowerCase()}`});ok.innerHTML=`Listo el cuenco de ${esc(C.n)}. <a href="#pedido">Ver tu pedido</a>`};
$('#f-pedido').onsubmit=e=>{e.preventDefault();const ok=$('#o-ok');if(!cart.length){ok.textContent='Primero agrega una placa o un cuenco.';return}
  const c=cuentas(),m=['Hola, Space Store. Quiero hacer este pedido:','',...cart.map(i=>`• ${i.q} x ${i.k==='placa'?'Placa':'Cuenco'} "${i.n}": ${i.d}. ${usd(i.p*i.q)}`),'',`Productos: ${usd(c.sub)}`,`Envío: ${c.env?usd(c.env):'gratis'}`,`Total: ${usd(c.tot)}`,'',`Nombre: ${$('#o-n').value}`,`Ciudad: ${$('#o-c').value}`,`Dirección: ${$('#o-d').value}`];if($('#o-x').value.trim())m.push(`Notas: ${$('#o-x').value.trim()}`);
  const u='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(m.join('\n'));window.open(u,'_blank','noopener');
  ok.innerHTML=`Abrimos WhatsApp con tu pedido. Pulsa enviar para que nos llegue. <a href="${u}" target="_blank" rel="noopener">¿No se abrió? Toca aquí</a>`};
pintar();ver();document.fonts&&document.fonts.load('900 40px Nunito').then(()=>{pintar();ver()});

/* ---------- Fotos de mascotas ---------- */
if(FOTOS.length){$('#mascotas').hidden=false;$('#fotos').innerHTML=FOTOS.map(f=>`<img src="assets/mascotas/${encodeURIComponent(f.f)}" alt="${esc(f.t)}" loading="lazy">`).join('')}

/* ---------- Entradas ---------- */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){e[0].target.classList.add('in');o.disconnect()}},{threshold:.3}).observe($('.map'));

/* ---------- Portada con scroll ---------- */
const hero=$('.hero'),stage=$('.stage'),video=$('#hero'),ring=$('.ring'),poster=$('.poster');
const bands=$$('.band').map(el=>({el,a:+el.dataset.a,b:+el.dataset.b,op:-1,k:-1}));
bands.forEach(({el})=>{const h=el.querySelector('h1,h2'),t=h.textContent,ws=t.split(' ');h.setAttribute('aria-label',t);h.innerHTML=ws.map((w,i)=>`<span class="w" aria-hidden="true" style="--th:${(i/ws.length*.5).toFixed(3)}">${w}</span>`).join(' ')});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=(p,a,b)=>{const t=clamp((p-a)/(b-a),0,1);return t*t*(3-2*t)};
const progress=()=>clamp(-hero.getBoundingClientRect().top/(hero.offsetHeight-innerHeight),0,1);
let target=0,shown=0,raf=null,last=0,onScreen=true,scrubOn=false,loadK=0,seekBusy=false,pend=null,lastP=-1;
function captions(p){if(Math.abs(p-lastP)>.001||p===0||p===1){lastP=p;stage.style.setProperty('--p',p.toFixed(4))}
  bands.forEach((b,i)=>{const f=Math.min(.03,(b.b-b.a)/3);const op=(i===0?1:smooth(p,b.a,b.a+f))*(i===bands.length-1?1:1-smooth(p,b.b-f,b.b));let k=clamp((p-b.a)/.045,0,1);if(i===0)k=Math.max(k,loadK);
    if(Math.abs(op-b.op)>.004||(op!==b.op&&(op===0||op===1))){b.op=op;b.el.style.opacity=op;b.el.classList.toggle('on',op>.5);b.el.style.visibility=op<.01?'hidden':'visible'}
    if(Math.abs(k-b.k)>.008||(k!==b.k&&(k===0||k===1))){b.k=k;b.el.style.setProperty('--k',k.toFixed(3))}})}
function seek(t){if(!video.duration)return;if(seekBusy){pend=t;return}if(Math.abs(video.currentTime-t)<.004)return;seekBusy=true;video.currentTime=t}
video.addEventListener('seeked',()=>{seekBusy=false;if(pend!==null){const t=pend;pend=null;seek(t)}});
video.addEventListener('error',()=>{seekBusy=false;pend=null;if(video.getAttribute('src'))fail()});
function tick(now){const dt=Math.min(100,now-(last||now));last=now;shown+=(target-shown)*(1-Math.pow(.84,dt/16.667));if(Math.abs(target-shown)<.0005){shown=target;raf=null;last=0}else raf=requestAnimationFrame(tick);seek(Math.min(shown*video.duration,video.duration-.04));captions(shown)}
function onScroll(){target=progress();if(raf===null&&onScreen)raf=requestAnimationFrame(tick)}
new IntersectionObserver(e=>{onScreen=e[0].isIntersecting;if(onScreen&&scrubOn)onScroll()}).observe(hero);
function fail(){stage.classList.add('video-failed')}
function ready(){video.addEventListener('loadeddata',()=>{stage.classList.add('video-ready');seek(progress()*video.duration)},{once:true});video.load()}
async function blob(){if(location.protocol==='file:'){ring.style.setProperty('--ld',0);video.preload='auto';video.src=VIDEO_URL;ready();return}
  const ctl=new AbortController();let dog=setTimeout(()=>ctl.abort(),20000);const r=await fetch(VIDEO_URL,{priority:'low',signal:ctl.signal});if(!r.ok)throw 0;const total=+r.headers.get('Content-Length')||VIDEO_BYTES,rd=r.body.getReader(),ch=[];let got=0,lr=0;
  for(;;){const{done,value}=await rd.read();if(done)break;clearTimeout(dog);dog=setTimeout(()=>ctl.abort(),20000);ch.push(value);got+=value.length;const f=Math.min(1,got/total),n=performance.now();if(n-lr>100||f===1){lr=n;ring.style.setProperty('--ld',Math.round(126*(1-f)))}}
  clearTimeout(dog);ring.style.setProperty('--ld',0);video.src=URL.createObjectURL(new Blob(ch,{type:'video/mp4'}));ready()}
function pinta(src){return new Promise(r=>{const i=new Image();i.onload=()=>{poster.style.backgroundImage=`url('${src}')`;stage.classList.add('has-poster');r(true)};i.onerror=()=>{stage.classList.add('sin-foto');r(false)};i.src=src})}
let init=false;function initHero(){if(init)return;init=true;let go=false;const start=()=>{if(go)return;go=true;blob().catch(fail)};pinta(POSTER).then(start);setTimeout(start,4000);
  const t0=performance.now();(function up(n){loadK=clamp((n-t0-150)/1100,0,1);captions(shown);if(loadK<1&&scrubOn)requestAnimationFrame(up);else loadK=1})(t0)}
const GATES=['(max-width: 720px)','(orientation: portrait) and (max-width: 1024px)','(orientation: portrait) and (pointer: coarse)','(orientation: landscape) and (pointer: coarse) and (max-height: 560px)','(prefers-reduced-motion: reduce)'];
const MQ=GATES.map(q=>matchMedia(q));let fija=false;
function mode(){if(MQ.some(m=>m.matches)){if(scrubOn){scrubOn=false;removeEventListener('scroll',onScroll);if(raf!==null){cancelAnimationFrame(raf);raf=null}}stage.style.removeProperty('--p');if(!fija){fija=true;pinta(FINAL)}}
  else if(!scrubOn){scrubOn=true;if(fija){fija=false;pinta(POSTER)}addEventListener('scroll',onScroll,{passive:true});bands.forEach(b=>{b.op=-1;b.k=-1});lastP=-1;initHero();captions(progress());onScroll()}}
MQ.forEach(m=>m.addEventListener('change',mode));mode();
})();
