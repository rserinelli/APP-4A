/* 14.08 (Rossana, 26/12, 12:23): titolo e spiegazione SOPRA l'animazione, come la BETA 14.07. */
/* 14.00 (Rossana, 25/12/2026): le 5 schermate che presentano il calendario nuovo, solo la prima volta dopo l'aggiornamento.
   Decide index.html quando aprirle (novitaCalendario); qui solo il disegno. window.NOVITA(dove, fine, apri) → funzione che le chiude.
   Classi: nv-… e nx-…, tutte dentro .nv. Tocco = avanti (a sinistra indietro), dito tenuto = ferma, alla fine si chiudono da sole. */
(function(){
'use strict';
const R='#d50000',B='#1f5f99';
const si='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>';
const riga=(g,n,t,c,ck,cl='',i=0)=>`<div class="nx-r ${cl&&'nx-'+cl}" style="--c:${c};--i:${i}">${ck?`<span class="nx-ck">${si}</span>`:'<span></span>'}<span class="nx-d">${g}<b>${n}</b></span><span class="nx-ev">${t}</span></div>`;
const MOD=['lun',11,'Campo Scuola: modulo',B,1],CAP=['mer',20,'Campo Scuola: caparra',R,1],TOR=['gio',7,'Si torna a scuola',B,0];

const mese=()=>{let h='';for(let i=0;i<35;i++){const n=i-3;h+=n<1||n>31?'<span></span>':`<span class="${n<7?'nx-vac':[7,11,20].includes(n)?'nx-on':''}" style="--c:${n==20?R:B}">${n}${n==7?'<em></em>':n==11||n==20?'<i class="nx-c"></i>':''}</span>`}return h};
const sett=()=>['lun','mar','mer','gio','ven','sab','dom'].map((g,i)=>`<div class="nx-w"><b>${11+i}</b><span style="--c:${B}">${i?'':'<i class="nx-c"></i>Campo Scuola: modulo'}</span></div>`).join('');
const PROG=[['12:30','Uscita senza mensa'],['13:00','Uscita con mensa'],['16:00','Rientro già vestiti'],['16:30','Spettacolo']];
const SCHERMATE=[
 {t:6000,h:'Il calendario è nuovo',p:'Con il cerchietto: una cosa da fare. Senza cerchietto: un appuntamento.',
  v:()=>`<div class="nv-q">${riga(...TOR,'',0)+riga(...MOD,'',1)+riga(...CAP,'',2)}</div>`},
 {t:7500,h:'Fatto? Tocca il cerchietto',p:'La spunta vale per tutta la famiglia. È solo un promemoria: non firma e non paga al posto vostro.',
  v:()=>`<div class="nv-q"><h3>Da fare</h3>${riga(...CAP,'b')}${riga(...MOD,'a')}<h3 class="nx-h">Fatte oggi</h3><div class="nx-f">${si}Campo Scuola: modulo</div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Non partecipate? Un tocco solo',p:"«Non aderiamo» spegne le cose da fare e mette in grigio l'appuntamento. Se cambiate idea, tornano.",
  v:()=>`<div class="nv-q">${riga('apr',14,'Campo Scuola',B,0,'gita')}<h3 class="nx-h">Fatte oggi</h3><div class="nx-f">${si}Campo Scuola · non aderiamo</div><div class="nx-g">${riga('gen',11,'Campo Scuola: modulo',B,1)}<div class="nx-no"><b>Non aderiamo</b></div>${riga('gen',20,'Campo Scuola: caparra',R,1)}</div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Tanti orari, un appuntamento solo',p:'Toccate la giornata: dentro trovate tutto il programma, ora per ora.',
  v:()=>`<div class="nv-q"><div class="nx-r" style="--c:${B}"><span class="nx-d">gio<b>17</b></span><div class="nx-ev">Spettacolo di Natale<div class="nx-ap"><div>${PROG.map((x,i)=>`<div class="nx-pg" style="--i:${i}">${x[0]}<i></i><span>${x[1]}</span></div>`).join('')}</div></div></div></div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Quattro modi per guardarlo',p:"Ogni cosa da fare compare una volta sola, nell'ultimo giorno utile.",a:'Apri il calendario',
  v:()=>`<div class="nv-q"><div class="nx-p4"><i></i><span>Prossimi</span><span>Giorno</span><span>Settimana</span><span>Mese</span></div><div class="nx-vs">
<div style="--i:0">${riga(...TOR)+riga(...MOD)+riga(...CAP)}</div>
<div style="--i:1"><h3>Lunedì 11 gennaio</h3>${riga(...MOD)}</div>
<div style="--i:2">${sett()}</div><div class="nx-fine"><h3>Gennaio 2027</h3><div class="nx-m">${mese()}</div></div></div></div>`}];

/* fine() = chiusa in qualunque modo; apri() = toccato «Apri il calendario» */
function novita(dove,fine,apri){
  const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,box=document.createElement('div');
  let n=0,giu=0,lungo=false,timer,finita=false;
  box.className='nv';box.tabIndex=-1;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Novità del calendario');
  const chiudi=f=>{if(finita)return;finita=true;removeEventListener('keydown',tasti);document.removeEventListener('visibilitychange',occhio);box.classList.add('nx-via');setTimeout(()=>{box.remove();f&&f()},calmo?0:300)};
  const vai=k=>{if(finita)return;if(k>=SCHERMATE.length)return chiudi(fine);n=Math.max(0,k);disegna()};
  const ferma=s=>box.classList.toggle('nx-fermo',s);
  function disegna(){
    const s=SCHERMATE[n];ferma(false);
    box.innerHTML=`<div class="nv-b" aria-hidden="true">${SCHERMATE.map((x,i)=>`<span class="${i<n||(calmo&&i==n)?'nx-ok':i==n?'nx-ora':''}" style="--t:${x.t}ms"><i></i></span>`).join('')}</div><button class="nv-x">Salta</button>
<div class="nv-s nx-s${n+1}"><div aria-live="polite"><h2>${s.h}</h2><p>${s.p}</p></div><div class="nv-v" aria-hidden="true">${s.v()}</div></div>
<button class="nv-a ${s.a||calmo?'':'nx-vuoto'}">${s.a||'Avanti'}</button>`;
    box.querySelector('.nv-x').onclick=()=>chiudi(fine);
    box.querySelector('.nv-a').onclick=()=>s.a?chiudi(()=>{fine&&fine();apri&&apri()}):vai(n+1);
  }
  box.addEventListener('animationend',e=>{if(e.animationName=='nvB')vai(n+1)});
  box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;giu=1;lungo=false;ferma(true);timer=setTimeout(()=>lungo=true,300)});
  box.addEventListener('pointerup',e=>{if(!giu)return;giu=0;clearTimeout(timer);ferma(false);if(lungo)return;const r=box.getBoundingClientRect();vai(e.clientX-r.left<r.width*.3?n-1:n+1)});
  for(const x of ['pointercancel','pointerleave'])box.addEventListener(x,()=>{if(giu){giu=0;clearTimeout(timer);ferma(false)}});
  box.addEventListener('contextmenu',e=>e.preventDefault());
  function tasti(e){if(e.key=='Escape')chiudi(fine);if(e.key=='ArrowRight')vai(n+1);if(e.key=='ArrowLeft')vai(n-1)}
  function occhio(){ferma(document.hidden)}
  addEventListener('keydown',tasti);document.addEventListener('visibilitychange',occhio);
  dove.appendChild(box);disegna();box.focus({preventScroll:true});return ()=>chiudi(null);
}
const stile=document.createElement('style');stile.textContent=`/* righe del calendario, come nell'app */
.nv .nx-r{display:grid;grid-template-columns:34px 38px minmax(0,1fr);gap:8px;align-items:center;height:64px}
.nv .nx-ck{display:grid;place-items:center;width:30px;height:30px;border:2.5px solid var(--c);border-radius:50%;background:#fff;color:#fff}
.nv .nx-d{text-align:center;font-size:12px;font-weight:800;line-height:1.1;color:var(--muted);text-transform:uppercase}
.nv .nx-d b{display:block;font-size:20px;color:var(--ink)}
.nv .nx-ev{padding:9px 10px 9px 12px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:12px;font-size:15px;font-weight:800;line-height:1.25}
/* ===== NOVITÀ: la parte che va nell'app ===== */
.nv,.nv *{box-sizing:border-box;min-width:0}
.nv{--bg:#edf5fb;--ink:#15243b;--muted:#5a6b80;--line:#d6e4ef;--brand:#1f5f99;position:fixed;inset:0;z-index:900;color:var(--ink);font:600 16px/1.45 Nunito,system-ui,sans-serif;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(20px + env(safe-area-inset-bottom,0px));background:linear-gradient(#cfe8f7,#f4fafe 62%,#fff);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;animation:nvE .3s}
.nv.nx-via{opacity:0;transform:scale(.97);transition:.3s}
.nv:focus{outline:0}
.nv>*{width:100%;max-width:440px;margin-left:auto;margin-right:auto}
.nv button{font-family:inherit;cursor:pointer}
.nv button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.nv-b{display:flex;gap:6px}
.nv-b span{flex:1;height:5px;border-radius:9px;background:#fff;overflow:hidden;box-shadow:inset 0 0 0 1px #b5cfe1}
.nv-b i{display:block;height:100%;background:#d9a520;transform-origin:0;transform:scaleX(0)}
.nv-b .nx-ok i{transform:none}
.nv-b .nx-ora i{animation:nvB var(--t) linear forwards}
.nv>.nv-x{width:auto;margin:4px max(-8px,calc(50% - 228px)) 0 auto;}
.nv-x{min-height:44px;padding:0 8px;border:0;background:none;color:var(--brand);font-weight:800}
.nv-s{flex:1;min-height:0;display:flex;flex-direction:column}
.nv-v{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.nv-v::before{content:"";flex:1}.nv-v::after{content:"";flex:3}
.nv-v .nv-q{flex:none}
.nv-q{position:relative;background:var(--bg);border:1.5px solid #d9b44a;border-radius:20px;padding:12px;box-shadow:0 10px 26px rgba(20,50,90,.12)}
.nv h2{margin:6px 0 6px;font-size:27px;font-weight:900;line-height:1.12;text-wrap:balance}
.nv p{margin:0;font-size:17px;line-height:1.4;color:#34465c;min-height:4.2em}
.nv-a{width:100%;min-height:52px;margin-top:12px;border:0;border-radius:14px;background:var(--brand);color:#fff;font-size:17px;font-weight:800}
.nv-a.nx-vuoto{visibility:hidden}
.nv h3{margin:0;font-size:18px;font-weight:800;line-height:30px}
/* 1 */
.nv .nx-s1 .nx-r{animation:nvS .5s calc(.25s + var(--i)*.35s) backwards cubic-bezier(.2,.8,.3,1)}
.nv .nx-s1 .nx-ck{animation:nvP .7s calc(2.1s + var(--i)*.35s) 2}
/* 2 */
.nv .nx-s2 .nv-q{height:220px}
.nv .nx-s2 .nx-a{position:absolute;left:12px;right:12px;top:42px;opacity:0;animation:nvA 3.3s}
.nv .nx-s2 .nx-a .nx-ck{animation:nvC .3s 2s both}
.nv .nx-s2 .nx-a .nx-ev{animation:nvG .3s 2.3s both}
.nv .nx-s2 path{stroke-dasharray:24;animation:nvT .4s 2.1s both}
.nv .nx-s2 .nx-b{animation:nvSu .6s 3.2s both cubic-bezier(.45,0,.2,1)}
.nv .nx-s2 .nx-h{margin-top:20px;animation:nvE .4s 3.5s both}
.nv .nx-s2 .nx-f{display:flex;align-items:center;gap:8px;min-height:36px;font-size:15px;font-weight:700;color:#3f4d5c;animation:nvF .7s 3.2s both cubic-bezier(.45,0,.2,1)}
.nv .nx-s2 .nx-dito{position:absolute;left:8px;top:55px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s 1s}
/* 3: non aderiamo */
.nv .nx-s3 .nx-r{height:58px}
.nv .nx-s3 .nv-q{height:226px}
.nv .nx-s3 .nx-g{position:absolute;left:12px;right:12px;top:12px;opacity:0;animation:nvA2 3.4s}
.nv .nx-s3 .nx-no{height:26px;padding-left:88px;font-size:15px;font-weight:800;color:var(--brand)}
.nv .nx-s3 .nx-no b{display:inline-block;border-radius:8px;animation:nvN .5s 2s}
.nv .nx-s3 .nx-gita{animation:nvSg .7s 3.2s backwards cubic-bezier(.45,0,.2,1)}
.nv .nx-s3 .nx-gita .nx-ev{color:#8a96a3;border-left-color:#b8c2cc;background:#f6f8fa;animation:nvGr 2.4s backwards}
.nv .nx-s3 .nx-gita .nx-d b{color:#8193a7}
.nv .nx-s3 .nx-h{margin-top:14px;animation:nvE .4s 3.8s both}
.nv .nx-s3 .nx-f{display:flex;align-items:center;gap:8px;min-height:36px;font-size:15px;font-weight:700;color:#6b7988;animation:nvS .5s 3.9s both}
.nv .nx-s3 .nx-dito{position:absolute;left:120px;top:63px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s 1s}
/* 4: giornata con il programma */
.nv .nx-s4 .nx-r{height:auto;grid-template-columns:38px minmax(0,1fr);align-items:start}
.nv .nx-s4 .nv-q{height:206px}
.nv .nx-s4 .nx-d{padding-top:8px}
.nv .nx-s4 .nx-ev small{display:block;font-size:13px;color:var(--muted)}
.nv .nx-s4 .nx-ap{display:grid;grid-template-rows:1fr;animation:nvAp .6s 1.9s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-s4 .nx-ap>div{overflow:hidden}
.nv .nx-s4 .nx-pg{display:grid;grid-template-columns:42px 10px minmax(0,1fr);gap:7px;position:relative;padding-top:11px;font-size:14.5px;line-height:20px;animation:nvS .45s calc(2.1s + var(--i)*.4s) backwards}
.nv .nx-s4 .nx-pg i{width:10px;height:10px;margin-top:5px;border-radius:50%;background:var(--c)}
.nv .nx-s4 .nx-pg:not(:last-child)::after{content:"";position:absolute;left:53px;top:26px;bottom:-16px;width:2px;background:var(--c)}
.nv .nx-s4 .nx-pg span{font-weight:600}
.nv .nx-s4 .nx-dito{position:absolute;left:55%;top:11px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s .8s}
/* 5 */
.nv .nx-p4{position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-bottom:10px;background:#fbf3dd;border-radius:99px}
.nv .nx-p4 span{position:relative;text-align:center;font-size:14px;font-weight:800;line-height:40px;color:#5c3a00}
.nv .nx-p4 i{position:absolute;inset:0 75% 0 0;border:1px solid #c99212;border-radius:99px;background:linear-gradient(#fbe08a,#e9b93a);transform:translateX(300%);animation:nvO 6.4s backwards}
.nv .nx-vs{position:relative;height:216px}
.nv .nx-vs>div{position:absolute;inset:0;opacity:0;animation:nvV 1.75s calc(var(--i)*1.6s) backwards}
.nv .nx-vs>.nx-fine{opacity:1;animation:nvE .3s 4.8s backwards}
.nv .nx-w{display:grid;grid-template-columns:30px 1fr;align-items:center;height:30px;border-top:1px solid var(--line);font-size:14px;font-weight:800}
.nv .nx-w span{display:flex;align-items:center;gap:6px;font-size:13px}
.nv .nx-c{display:inline-block;flex:none;width:12px;height:12px;border:2px solid var(--c);border-radius:50%;background:#fff}
.nv .nx-m{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.nv .nx-m span{height:33px;border-radius:8px;text-align:center;font-size:13px;font-weight:800;line-height:18px;color:#5a6b80}
.nv .nx-m .nx-vac{background:#f3e6f8}.nx-m .nx-on{background:#fff;color:var(--ink);box-shadow:0 0 0 1px #b8cde0}
.nv .nx-m .nx-c{display:block;margin:-1px auto 0;width:11px;height:11px}.nx-m em{display:block;width:70%;height:5px;margin:3px auto;border-radius:3px;background:var(--c)}
@keyframes nvA2{0%,80%{opacity:1;transform:none}100%{opacity:0;transform:scale(.96)}}
@keyframes nvSg{from{transform:translateY(142px)}}
@keyframes nvGr{0%,90%{color:#15243b;border-left-color:#1f5f99;background:#fff}}
@keyframes nvN{40%{background:#cfe3f3;box-shadow:0 0 0 5px #cfe3f3}}
@keyframes nvAp{from{grid-template-rows:0fr}}
@keyframes nvE{from{opacity:0}}
@keyframes nvB{to{transform:none}}
@keyframes nvS{from{opacity:0;transform:translateY(18px)}}
@keyframes nvP{45%{transform:scale(1.25);box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 22%,transparent)}}
@keyframes nvA{0%,96%{opacity:1}100%{opacity:0}}
@keyframes nvC{from{background:#fff}50%{transform:scale(1.18)}to{background:var(--c)}}
@keyframes nvG{to{color:#8a96a3}}
@keyframes nvT{from{stroke-dashoffset:24}}
@keyframes nvSu{from{transform:translateY(64px)}}
@keyframes nvF{from{transform:translate(40px,-125px) scale(1.1);opacity:0}25%{opacity:1}}
@keyframes nvD{0%{opacity:0;transform:translate(70px,60px)}50%{opacity:1;transform:none}68%{opacity:1;transform:scale(.72)}85%{opacity:1;transform:none}100%{opacity:0}}
@keyframes nvO{0%,23%{transform:none}27%,48%{transform:translateX(100%)}52%,73%{transform:translateX(200%)}77%,100%{transform:translateX(300%)}}
@keyframes nvV{0%{opacity:0}12%,90%{opacity:1}100%{opacity:0}}
.nv.nx-fermo *{animation-play-state:paused!important}
@media(max-height:640px){.nv h2{font-size:23px;margin-top:0}.nv p{font-size:15.5px}.nv .nx-s5 p,.nv .nx-s3 p,.nv .nx-s4 p{min-height:0}.nv>.nv-x{margin-top:0}}
@media(max-width:350px){.nx-s4 .nv-q{height:232px}.nx-p4 span{font-size:12.5px}.nv-q{padding:10px}.nx-r{gap:6px}}
@media(prefers-reduced-motion:reduce){.nv,.nv *{animation:none!important;transition:none!important}}
`;document.head.appendChild(stile);
window.NOVITA=novita;
})();
