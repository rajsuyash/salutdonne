const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const say=$('#say');say.innerHTML=say.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=$$('span',say);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('s');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.up').forEach(e=>io.observe(e));
const day=$('#day'),sc=$$('.sc'),tabs=$$('.tabs a'),clock=$('#clock'),bar=$('.bar'),hero=$('.hero'),N=sc.length,mm=matchMedia('(min-width:900px) and (min-height:620px) and (prefers-reduced-motion:no-preference)'),T=sc.map(s=>{const[a,b]=s.dataset.t.split(':');return a*60+ +b});
const parts=sc.map(s=>$$('.ln,.note',s));
function frame(){q=0;const vh=innerHeight,y=scrollY;bar.classList.toggle('on',y>vh*.8);hero.style.setProperty('--h',cl(y/vh));
const r=say.getBoundingClientRect(),p=cl((vh*.82-r.top)/(r.height+vh*.34));words.forEach((w,i)=>w.style.setProperty('--o',.16+.84*cl(p*words.length*1.05-i)));
if(!mm.matches)return;const u=cl(-day.getBoundingClientRect().top/vh,0,N-.001),k=Math.floor(u);
sc.forEach((s,i)=>{const q=u-i,inn=i===0?1:cl((q+.16)/.16),a=(i===0?1:cl((q-.0)/.07))*(i===N-1?1:1-cl((q-.86)/.08));s.style.setProperty('--in',inn);s.style.setProperty('--a',q<-.2?0:a);s.style.setProperty('--p',cl(q));s.classList.toggle('on',i===k);s.inert=i!==k;parts[i].forEach((e,j)=>e.classList.toggle('s',q>=.07+j*.115))});
tabs.forEach((t,i)=>{t.classList.toggle('on',i===k);i===k?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});
const f=cl((u-k-.8)/.2),m=Math.round(T[k]+(k<N-1?(T[k+1]-T[k])*f:0));clock.textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
let q=0;const ask=()=>q||(q=requestAnimationFrame(frame));addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);mm.addEventListener('change',()=>{sc.forEach(s=>s.inert=false);ask()});frame();
tabs.forEach((t,i)=>t.addEventListener('click',e=>{e.preventDefault();scrollTo({top:day.getBoundingClientRect().top+scrollY+innerHeight*(i+.66),behavior:'smooth'})}));
const rail=$('#rail'),pv=$('#pv'),nx=$('#nx'),st=()=>{pv.disabled=rail.scrollLeft<8;nx.disabled=rail.scrollLeft+rail.clientWidth>rail.scrollWidth-8};pv.onclick=()=>rail.scrollBy({left:-424,behavior:'smooth'});nx.onclick=()=>rail.scrollBy({left:424,behavior:'smooth'});rail.addEventListener('scroll',st,{passive:true});st();
const M=JSON.parse($('.calc').dataset.m),money=new Intl.NumberFormat(M.locale,{style:'currency',currency:M.currency,maximumFractionDigits:0});
// A visitor who came from a campaign keeps that campaign on the way to sign-up. Nothing is stored here.
const came=[...new URLSearchParams(location.search)].filter(([k])=>/^(utm_(source|medium|campaign|content|term)|gclid|fbclid|ref)$/.test(k));
if(came.length)$$('a[href*="/signup?"]').forEach(a=>{const u=new URL(a.href);u.search=new URLSearchParams(came);a.href=u});
const n=$('#n'),m=$('#m'),calc=()=>{$('#no').textContent=n.value;$('#mo').textContent=(+m.value).toLocaleString(document.documentElement.lang);$('#t').textContent=money.format(n.value*m.value*M.rate+M.number)};n.oninput=m.oninput=calc;calc();
