(()=>{
'use strict';
const d=document,root=d.documentElement,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const I=(()=>{try{return JSON.parse($('#i18n').textContent)}catch(e){return {}}})();
const L=root.lang||'ru',BASE=root.dataset.base||'',PAGE=d.body.dataset.page||'home';
const ENDPOINT='https://roman-studio.fabrika-shorts.workers.dev/api/lead';

/* reveal on scroll */
if('IntersectionObserver' in window&&!RM){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 $$('.rv').forEach(e=>io.observe(e));
}else $$('.rv').forEach(e=>e.classList.add('in'));

/* counters: only real numbers (data-count) */
const cio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.count;if(RM){el.textContent=n;return}let t0=null;const step=t=>{t0??=t;const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})):null;
$$('[data-count]').forEach(e=>cio?cio.observe(e):0);

/* tilt + glass highlight + magnetic (pointer devices only) */
if(FINE&&!RM){
 $$('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(900px) rotateX(${((.5-y)*5).toFixed(2)}deg) rotateY(${((x-.5)*6).toFixed(2)}deg)`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('pointerleave',()=>{c.style.transform=''})});
 $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${((e.clientX-r.left-r.width/2)*.18).toFixed(1)}px,${((e.clientY-r.top-r.height/2)*.28).toFixed(1)}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
 const y=$('.yacht'),h=$('.hero2');
 if(y&&h)h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();y.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*-26+'px');y.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*-14+'px')});
}
/* hero background parallax on scroll */
const bg=$('.hero2 .bg');
if(bg&&!RM){let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=Math.min(scrollY,900);bg.style.transform=`translate3d(0,${(y*.18).toFixed(1)}px,0)`;tk=false})},{passive:true})}

/* dropdowns: click for touch, Esc closes */
$$('.dd>button').forEach(b=>b.addEventListener('click',()=>{const dd=b.parentElement,o=!dd.classList.contains('open');$$('.dd.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});if(o){dd.classList.add('open');b.setAttribute('aria-expanded','true')}}));
d.addEventListener('click',e=>{if(!e.target.closest('.dd'))$$('.dd.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')})});
d.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.dd.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});const m=$('.mm[open]');if(m)m.open=false}});

/* filter chips */
$$('[data-filter-group]').forEach(g=>{const items=$$('[data-cat]',$(g.dataset.filterGroup));$$('button',g).forEach(b=>b.addEventListener('click',()=>{$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));items.forEach(i=>{i.hidden=!(b.dataset.f==='all'||i.dataset.cat.split(' ').includes(b.dataset.f))})}))});

/* tabs */
$$('[role=tablist]').forEach(tl=>{const tabs=$$('[role=tab]',tl);const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=d.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on});const f=tl.dataset.syncForm;if(f&&t.dataset.v){const s=$(f);if(s)s.value=t.dataset.v}};tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=tabs[(i+k+tabs.length)%tabs.length];n.focus();sel(n)}})})});

/* lightbox */
const lb=$('#lb');
$$('.gal a').forEach(a=>a.addEventListener('click',e=>{if(!lb||!lb.showModal)return;e.preventDefault();$('img',lb).src=a.href;$('img',lb).alt=$('img',a).alt;lb.showModal()}));

/* modal dialogs: generic open/close, Esc native, click on backdrop closes */
const dlgs=$$('dialog');
dlgs.forEach(dl=>{dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});$$('[data-close]',dl).forEach(b=>b.addEventListener('click',()=>dl.close()))});
const rq=$('#rq');
function openRq(svc){if(!rq||!rq.showModal)return false;if(svc){const s=$('[name=svc]',rq);if(s&&[...s.options].some(o=>o.value===svc))s.value=svc}step(1);rq.showModal();setTimeout(()=>{const f=$('select,input',rq);f&&f.focus()},60);return true}
$$('[data-rq]').forEach(a=>a.addEventListener('click',e=>{if(openRq(a.dataset.rq||''))e.preventDefault()}));
function step(n){if(!rq)return;$$('[data-step]',rq).forEach(s=>s.hidden=s.dataset.step!=n);$$('.st-dots i',rq).forEach((i,k)=>i.classList.toggle('on',k<n))}
if(rq){const nx=$('[data-next]',rq),bk=$('[data-back]',rq);nx&&nx.addEventListener('click',()=>step(2));bk&&bk.addEventListener('click',()=>step(1))}

/* search overlay */
const sr=$('#sr');let idx=null;
$$('[data-search]').forEach(b=>b.addEventListener('click',async()=>{if(!sr||!sr.showModal)return;sr.showModal();const inp=$('input',sr);inp.focus();if(!idx){try{idx=await (await fetch(BASE+'js/search-'+L+'.json')).json()}catch(e){idx=[]}}render('')}));
function render(q){const ul=$('ul',sr);if(!idx)return;q=q.trim().toLowerCase();const r=idx.filter(x=>!q||(x.t+' '+x.d).toLowerCase().includes(q)).slice(0,12);ul.innerHTML='';r.forEach(x=>{const li=d.createElement('li'),a=d.createElement('a'),s=d.createElement('small');a.href=BASE+x.u;a.textContent=x.t;s.textContent=x.d;a.append(s);li.append(a);ul.append(li)});if(!r.length){const li=d.createElement('li');li.textContent=I.nores||'—';ul.append(li)}}
if(sr)$('input',sr).addEventListener('input',e=>render(e.target.value));

/* sticky dock appears after scrolling */
const dk=$('.dock');if(dk){const f=$('#req');let vis=false;const up=()=>{const fr=f?f.getBoundingClientRect():null;const nearForm=fr&&fr.top<innerHeight&&fr.bottom>0;dk.classList.toggle('on',scrollY>420&&!nearForm)};addEventListener('scroll',up,{passive:true});up()}

/* lead forms */
const t=k=>I[k]||k;
async function send(form,payload){
 const box=$('.status',form);box.className='status';
 if(!payload.name||payload.contact.length<5){box.textContent=t('need');box.className='status bad';return}
 const btn=$('button[type=submit]',form);btn.disabled=true;
 const fail=()=>{box.textContent=t('fail');box.className='status bad';try{navigator.clipboard.writeText(payload.msg).catch(()=>{})}catch(e){}const a=d.createElement('a');a.href='https://t.me/fabrika_shorts?text='+encodeURIComponent(payload.msg);a.rel='noopener';a.textContent=' Telegram';a.style.fontWeight='650';box.append(a)};
 try{const r=await fetch(ENDPOINT,{method:'POST',headers:{'content-type':'text/plain;charset=UTF-8'},body:JSON.stringify(payload)});
  if(r.ok){box.textContent=t('ok');box.className='status ok';form.reset();if(form.closest('#rq'))step(3);est()}else if(r.status===429){box.textContent=t('tooFast');box.className='status bad'}else fail()}
 catch(e){fail()}
 btn.disabled=false;box.scrollIntoView({block:'nearest'});
}
$$('form[data-lead]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
 const owner=f.dataset.lead==='owner';
 const msg=owner?['owner: '+(v.kind||''),v.city||'',v.msg||''].filter(Boolean).join(' | '):['['+(v.svc||PAGE)+'] '+(v.place||''),'date: '+(v.date||'-'),'people: '+(v.people||'-'),v.qty&&(v.svc==='car'||v.svc==='stay')?'qty: '+v.qty:'',v.hours?'hours: '+v.hours:'',v.msg||''].filter(Boolean).join(' | ');
 send(f,{site:'arribo-'+PAGE+(owner&&PAGE==='home'?'-owner':''),name:(v.name||'').trim(),contact:(v.contact||'').trim(),msg:((v.name||'')+' '+(v.contact||'')+' | '+msg).slice(0,600),lang:L,website:v.website||''})}));
$$('input[type=date]').forEach(i=>i.min=new Date(Date.now()-864e5).toISOString().slice(0,10));

/* estimator (home only) */
const R={transfer:[45,120,'u_trip'],yacht:[465,1390,'u_boat'],tour:[80,150,'u_pp','p'],car:[40,60,'u_day','q'],stay:[80,400,'u_night','q'],estate:null};
const f=$('#f'),sel=$('#svc-sel'),fmt=n=>'$'+n.toLocaleString('en-US');
function est(){
 if(!f||!sel||!$('#sum'))return;const s=sel.value,r=R[s],ql=$('#qty-l');
 ql.style.display=(s==='car'||s==='stay')?'':'none';$('#qty-t').textContent=t(s==='car'?'qDays':'qNights');
 const sum=$('#sum'),unit=$('#unit'),dep=$('#dep');
 if(!r||f.place.value==='other'){sum.textContent=r?t('after'):'15–40k MXN';unit.textContent=r?'':t('u_month');dep.textContent='';return}
 const n=Math.max(1,Math.min(60,parseInt(r[3]==='p'?f.people.value:f.qty.value)||1)),m=r[3]?n:1;
 sum.textContent=fmt(r[0]*m)+'–'+fmt(r[1]*m).slice(1);unit.textContent=t(r[2]).replace('{n}',n);
 dep.textContent=t('dep').replace('{a}',fmt(Math.round(r[0]*m*.1))+'–'+fmt(Math.round(r[1]*m*.2)).slice(1));
}
if(f){f.addEventListener('input',est);$$('[data-s]').forEach(el=>{el.addEventListener('click',e=>{if(e.target.closest('a'))return;sel.value=el.dataset.s;est();$('#req').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>sel.focus({preventScroll:true}),300)});if(el.tagName==='TR'){el.tabIndex=0;el.addEventListener('keydown',e=>{if(e.key==='Enter')el.click()})}});$$('[data-place]').forEach(a=>a.addEventListener('click',()=>{f.place.value=a.dataset.place;est()}));est()}

/* hero finder: prefill the request form */
const fd=$('[data-finder]');if(fd)fd.addEventListener('submit',e=>{const fm=$('#f');if(!fm)return;e.preventDefault();const v=Object.fromEntries(new FormData(fd));fm.svc.value=v.f_svc;if(v.f_date)fm.date.value=v.f_date;if(v.f_people)fm.people.value=v.f_people;est();$('#req').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>fm.name.focus({preventScroll:true}),400)});
/* airport distance picker */
const zs=$('[data-zone]');if(zs){const up=()=>{const o=zs.selectedOptions[0];$('[data-zone-km]').textContent=o.dataset.km||'';$('[data-zone-t]').textContent=o.dataset.t||''};zs.addEventListener('change',up);up()}
/* New Year layer: Dec 1 - Jan 31, bar off after Jan 2 */
const n=new Date();if(n.getMonth()===11||n.getMonth()===0)root.classList.add('is-xmas');
if(n.getMonth()===0&&n.getDate()>2){const x=$('.xbar');if(x)x.hidden=true}
/* Cancun clock (UTC-5, no DST) */
const ck=$('#clock');if(ck){const tick=()=>{ck.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'America/Cancun',hour:'2-digit',minute:'2-digit'})+' Cancún'};tick();setInterval(tick,30000)}
/* arrivals board flap (once) */
if(!RM&&$('.board')){const A='ABCDEFGHIJKLMNOPRSTUVWXYZ';$$('.flap').forEach((el,i)=>{const fin=el.textContent;let k=0;const id=setInterval(()=>{k++;el.textContent=fin.split('').map((c,j)=>j<k-i*2||c===' '?c:A[(k*7+j*5+i*3)%A.length]).join('');if(k-i*2>=fin.length){el.textContent=fin;clearInterval(id)}},55)})}

/* analytics events: no cookies; Vercel Web Analytics (window.va) if enabled, plus a DOM event */
const ev=(n,o)=>{try{window.va&&window.va('event',Object.assign({name:n},o||{}));document.dispatchEvent(new CustomEvent('arribo:event',{detail:Object.assign({name:n},o||{})}))}catch(_){}};
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;if(a.hasAttribute('data-rq'))ev('request_open',{page:document.body.dataset.page});else if(a.href&&a.href.indexOf('t.me/')>-1)ev('telegram_click',{page:document.body.dataset.page});else if(a.href&&a.href.indexOf('wa.me')>-1)ev('whatsapp_click',{page:document.body.dataset.page})});
document.addEventListener('submit',e=>{if(e.target.matches('form[data-lead]'))ev('request_submit',{page:document.body.dataset.page})},true);
})();
