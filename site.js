{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
document.documentElement.classList.add('js');
const dks=$$('[data-dk]');
/* nav */
const nav=$('.nav'),mb=$('.mb');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
$$('.nav nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');ro.unobserve(e.target)}}),{threshold:.01,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(e=>ro.observe(e));
/* cv: offer the file through the viewer where it can */
let dl=null;if(window.claude&&claude.use)claude.use('downloads').then(d=>{dl=d}).catch(()=>{});
$$('a[data-cv]').forEach(a=>a.addEventListener('click',async e=>{if(!dl||!dl.save)return;e.preventDefault();try{const b=await(await fetch(a.getAttribute('href'))).blob();await dl.save({filename:"Zhasmin Khok CV.pdf",data:b})}catch(x){if(!x||!["declined","rate_limited"].includes(x.code))window.open(a.href,"_blank")}}));
/* hero switch */
const hero=$('.hero');
if(hero){
const sw=$('.mid0 .sw'),mk=$('.mark .sw'),rows=$$('.stgr');let st=[];
const flick=(r,o)=>{r.setAttribute('aria-checked',o);$('.sw',r).classList.toggle('is',o)};
const set=(on,fast)=>{sw.setAttribute('aria-checked',on);hero.classList.toggle('on',on);mk.classList.toggle('is',on);st.forEach(clearTimeout);st=[];rows.filter(r=>!r.classList.contains('no')).forEach((r,i)=>{if(on&&!fast&&!RM)st.push(setTimeout(()=>flick(r,true),850+i*170));else flick(r,on)});try{sessionStorage.setItem('on',on?1:0)}catch(_){}tone()};
/* click or drag the thumb */
let x0=null,moved=false;const th=$('i',sw);
sw.addEventListener('pointerdown',e=>{x0=e.clientX;moved=false;sw.setPointerCapture(e.pointerId)});
sw.addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>6)moved=true;if(moved){const m=sw.clientWidth/2,b=sw.getAttribute('aria-checked')==='true'?m:0;th.style.transition='none';th.style.translate=cl(b+d,0,m)+'px 0'}});
const up=e=>{if(x0===null)return;const d=e.clientX-x0,on=sw.getAttribute('aria-checked')==='true';x0=null;th.style.transition='';th.style.translate='';if(moved)set(on?d>-sw.clientWidth/4:d>sw.clientWidth/4)};
sw.addEventListener('pointerup',up);sw.addEventListener('pointercancel',up);
sw.addEventListener('click',()=>{if(moved){moved=false;return}set(sw.getAttribute('aria-checked')!=='true')});
let was=false;try{was=sessionStorage.getItem('on')==='1'}catch(_){}
if(was||scrollY>120)set(true,true);
addEventListener('scroll',()=>{if(scrollY>90&&!hero.classList.contains('on'))set(true)},{passive:true});
/* the small switches: all off turns the big one off, boring ideas never turn on */
rows.forEach(r=>r.addEventListener('click',()=>{const n=$('.stgn',r);if(r.classList.contains('no')){r.classList.remove('nah');void r.offsetWidth;r.classList.add('nah');n.textContent='Sorry, never.';clearTimeout(r._t);r._t=setTimeout(()=>{n.textContent='Boring ideas';r.classList.remove('nah')},1800);return}
flick(r,r.getAttribute('aria-checked')!=='true');if(!rows.some(q=>q.getAttribute('aria-checked')==='true'))setTimeout(()=>set(false),350)}));
}
/* scroll scenes */
const says=$$('.say p');
says.forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span>${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ')});
const lap=$('.lap'),gw=$$('.gw');
function tone(){const y=26,d=dks.some(s=>{if(s.classList.contains('hero')&&!s.classList.contains('on'))return false;const r=s.getBoundingClientRect();return r.top<=y+30&&r.bottom>y});nav.classList.toggle('dk',d)}
let tick=false;
const scene=()=>{tick=false;const H=innerHeight;tone();
says.forEach(p=>{const r=p.getBoundingClientRect(),s=p.children,k=RM?s.length:Math.round(cl((H*.82-r.top)/(r.height+H*.28))*s.length);for(let i=0;i<s.length;i++)s[i].classList.toggle('lit',i<k)});
if(lap){const r=lap.getBoundingClientRect(),o=RM?1:cl((H*.62-r.top)/(H*.8));lap.style.setProperty('--o',o);lap.style.setProperty('--s',RM?0:cl((-r.top-H*.32)/(r.height-H*1.45)))}
gw.forEach(g=>{const r=g.getBoundingClientRect();g.style.setProperty('--g',RM?1:cl((H*.45-r.top)/(H*.75)))})};
const req=()=>{if(!tick){tick=true;requestAnimationFrame(scene)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);scene();
/* highlights */
const hr=$('.hr');
if(hr){
const S=[...hr.children],D=$$('.dots button'),pp=$('.pp');let k=0,t=0,play=!RM,vis=false,last=0;const T=5200;
const mark=i=>{k=i;D.forEach((b,j)=>b.setAttribute('aria-current',j===i))};
const to=i=>{const s=S[i];hr.scrollTo({left:s.offsetLeft-(hr.clientWidth-s.clientWidth)/2,behavior:RM?'auto':'smooth'})};
hr.addEventListener('scroll',()=>{const c=hr.scrollLeft+hr.clientWidth/2;let b=0,m=1e9;S.forEach((s,i)=>{const d=Math.abs(s.offsetLeft+s.clientWidth/2-c);if(d<m){m=d;b=i}});if(b!==k){t=0;mark(b)}},{passive:true});
D.forEach((b,i)=>b.addEventListener('click',()=>{t=0;to(i)}));
hr.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();t=0;to(cl(k+d,0,S.length-1))}});
const ic=()=>{pp.classList.toggle('ps',!play);pp.setAttribute('aria-label',play?'Pause highlights':'Play highlights')};
pp.addEventListener('click',()=>{play=!play;ic()});ic();
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.4}).observe(hr);
const run=n=>{const d=Math.min(60,n-last);last=n;if(play&&vis){t+=d;if(t>=T){t=0;to((k+1)%S.length)}}D[k].style.setProperty('--p',play?t/T:1);requestAnimationFrame(run)};
mark(0);requestAnimationFrame(run);
}
/* filter */
const seg=$('.seg');
if(seg){
const B=$$('button',seg),C=$$('.cd');
const pos=()=>{const b=B.find(x=>x.getAttribute('aria-pressed')==='true');seg.style.setProperty('--sw',b.offsetWidth+'px');seg.style.setProperty('--sx',b.offsetLeft+'px')};
const lay=()=>{const v=C.filter(c=>!c.hidden);C.forEach(c=>c.classList.remove('wide'));if(v.length%2)v[0].classList.add('wide')};
const pick=b=>{B.forEach(x=>x.setAttribute('aria-pressed',x===b));pos();const go=()=>{C.forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.g!==b.dataset.f});lay()};if(document.startViewTransition&&!RM){C.forEach((c,i)=>c.style.viewTransitionName='c'+i);document.startViewTransition(go).finished.finally(()=>C.forEach(c=>c.style.viewTransitionName=''))}else go()};
B.forEach(b=>b.addEventListener('click',()=>pick(b)));lay();pos();addEventListener('resize',pos);document.fonts&&document.fonts.ready.then(pos);
}
/* before and after switches */
$$('.fl').forEach(f=>{const s=$('.sw',f);s.addEventListener('click',()=>{const o=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',o);f.classList.toggle('on',o)})});
/* rails */
$$('.ar').forEach(a=>{const r=a.closest('.sc').querySelector('.rl');if(!r)return;$$('button',a).forEach((b,i)=>b.addEventListener('click',()=>r.scrollBy({left:(i?1:-1)*r.clientWidth*.7,behavior:RM?'auto':'smooth'})))});
$$('.rl').forEach(r=>r.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();r.scrollBy({left:d*r.clientWidth*.6,behavior:RM?'auto':'smooth'})}}));
/* videos play only on screen */
const vo=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting&&!RM?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.3});
$$('video').forEach(v=>vo.observe(v));
/* cover flow */
const cf=$('.cf');
if(cf){
const I=[...cf.children],T=$('.cfl h2'),P=$('.cfl p');let cur=-1;
const draw=()=>{const c=cf.scrollLeft+cf.clientWidth/2,w=I[0].offsetWidth;let b=0,m=1e9;I.forEach((e,i)=>{const d=(e.offsetLeft+w/2-c)/w,a=Math.abs(d);if(a<m){m=a;b=i}const q=cl(d,-1,1);e.style.setProperty('--ry',RM?'0deg':q*-62+'deg');e.style.setProperty('--tz',RM?'0px':-Math.abs(q)*w*.55+'px');e.style.setProperty('--tx',RM?'0px':-(d-q)*w*.55-q*w*.1+'px');e.style.setProperty('--z',50-Math.round(a*5))});
if(b!==cur){cur=b;T.textContent=I[b].dataset.t;P.textContent=I[b].dataset.p}};
cf.addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});addEventListener('resize',draw);
const to=i=>{const e=I[cl(i,0,I.length-1)];cf.scrollTo({left:e.offsetLeft+e.offsetWidth/2-cf.clientWidth/2,behavior:RM?'auto':'smooth'})};
I.forEach((e,i)=>e.addEventListener('click',()=>to(i)));
$$('.cfn button').forEach((b,i)=>b.addEventListener('click',()=>to(cur+(i?1:-1))));
cf.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();to(cur+d)}});
const e=I[1];cf.scrollLeft=e.offsetLeft+e.offsetWidth/2-cf.clientWidth/2;draw();addEventListener('load',draw);
}
/* slide to say hi */
const sl=$('.sl'),MAIL='zhasminkhok@gmail.com',ok=$('.ok');
if(sl){
const b=$('button',sl);let x0=null,x=0;const max=()=>sl.clientWidth-b.offsetWidth-12;
const put=v=>{x=v;sl.style.setProperty('--sx',v+'px');sl.style.setProperty('--so',v/max())};
const done=()=>{sl.classList.add('bk');put(max());ok.textContent='Opening your mail app. If nothing happens, write to '+MAIL+'.';const a=document.createElement('a');a.href='mailto:'+MAIL+'?subject=Hi%20Zhasmin';document.body.append(a);a.click();a.remove();setTimeout(()=>put(0),2200)};
b.addEventListener('pointerdown',e=>{x0=e.clientX;sl.classList.remove('bk');b.setPointerCapture(e.pointerId)});
b.addEventListener('pointermove',e=>{if(x0!==null)put(cl(e.clientX-x0,0,max()))});
const end=()=>{if(x0===null)return;x0=null;sl.classList.add('bk');x>max()*.82?done():put(0)};
b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();done()}});
}
$$('.cp0').forEach(c=>c.addEventListener('click',()=>navigator.clipboard.writeText(MAIL).then(()=>{ok.textContent='Email copied.'}).catch(()=>{ok.textContent=MAIL})));
/* name in the header goes back to the start */
$('.mark').addEventListener('click',e=>{if(!hero)return;e.preventDefault();menu(false);scrollTo({top:0,behavior:RM?'auto':'smooth'})});
/* instagram highlights */
const ig=$('.ig');
if(ig){
const D=JSON.parse($('#hl').textContent),v=$('.igs1',ig),pb=$('.pb',v),st=$('.stp',v),T=4200;let h=0,k=0,t=0,open=false,vis=false,last=0;
D.forEach(d=>d[2].forEach(s=>{const i=new Image();i.src=s}));
const mark=()=>$$('.hls button').forEach((b,i)=>b.classList.toggle('now',open&&i===h));
const show=()=>{t=0;const d=D[h];st.src=d[2][k];st.alt='Story: '+d[3][k];$('.who img',v).src=d[0];$('.who b',v).textContent=d[1];pb.innerHTML=d[2].map((_,i)=>`<i style="--p:${i<k?1:0}"></i>`).join('');mark()};
const shut=()=>{open=false;v.hidden=true;mark()};
const go=n=>{k+=n;if(k<0){h=(h+D.length-1)%D.length;k=0}else if(k>=D[h][2].length){if(h===D.length-1)return shut();h++;k=0}show()};
$$('[data-h]').forEach(b=>b.addEventListener('click',()=>{h=+b.dataset.h;k=0;open=true;v.hidden=false;show()}));
$('.nx1',v).addEventListener('click',()=>go(1));$('.pv',v).addEventListener('click',()=>go(-1));$('.who button',v).addEventListener('click',shut);
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.4}).observe(ig);
const run=n=>{const d=Math.min(60,n-last);last=n;if(open&&vis&&!RM){t+=d;if(t>=T)go(1);else if(pb.children[k])pb.children[k].style.setProperty('--p',t/T)}requestAnimationFrame(run)};requestAnimationFrame(run);
}
}
