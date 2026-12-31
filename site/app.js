const kit=document.querySelector('.kit'),T=[...document.querySelectorAll('[role=tab]')],P=[...document.querySelectorAll('[role=tabpanel]')],wire=document.querySelector('.cable path'),[a,b]=document.querySelectorAll('.cable rect'),scr=document.querySelector('.screen');
let cur=0,from=null,raf;
const box=e=>{const r=e.getBoundingClientRect(),k=kit.getBoundingClientRect();return{l:r.left-k.left,r:r.right-k.left,t:r.top-k.top,b:r.bottom-k.top,x:r.left-k.left+r.width/2,y:r.top-k.top+r.height/2}};
const draw=p=>{const s=box(scr),low=box(T[5]),x=s.l+Math.min(90,(s.r-s.l)*.15),y=s.t;let sx=p.x,sy=p.y+8,d='M'+sx+','+sy;
// on phones a top-row cable drops through the gutter, clear of the labels below
if(low.t-box(T[0]).t>20&&p.y<low.t){const g=box(T[cur]),gx=cur%3===2?g.l:g.r,to=low.b-6;d+=' C'+sx+','+(sy+26)+' '+gx+','+(sy+2)+' '+gx+','+(low.t+16)+' L'+gx+','+to;sx=gx;sy=to}
const m=Math.max(20,(y-14-sy)*.75);wire.setAttribute('d',d+' C'+sx+','+(sy+m)+' '+x+','+(y-14-m)+' '+x+','+(y-14));a.setAttribute('x',p.x-15);a.setAttribute('y',p.y-13);b.setAttribute('x',x-15);b.setAttribute('y',y-20)};
const pick=(i,move=true,push=true)=>{cur=i;T.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1});P.forEach((p,n)=>{p.toggleAttribute('data-off',n!==i);p.classList.toggle('live',n===i)});scr.scrollTop=0;kit.style.setProperty('--wire','var(--w'+(i+1)+')');if(push)history.pushState(null,'','#'+P[i].id);
const to=box(T[i].querySelector('.jack'));cancelAnimationFrame(raf);if(!from||!move){from=to;return draw(to)}const s=from,t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/420)),e=1-(1-k)**3;from={x:s.x+(to.x-s.x)*e,y:s.y+(to.y-s.y)*e+Math.sin(k*Math.PI)*34};draw(from);if(k<1)raf=requestAnimationFrame(f)})(t0)};
const go=()=>{const [d,s]=location.hash.slice(1).split('/');if(s)show(Math.max(0,V.findIndex(v=>v.id==='projects/'+s)));pick(Math.max(0,P.findIndex(p=>p.id===d)),true,false)};
T.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+6)%6;pick(n);T[n].focus()}}});
addEventListener('popstate',go);new ResizeObserver(()=>{from=box(T[cur].querySelector('.jack'));draw(from)}).observe(kit);
const N=[...document.querySelectorAll('.names button')],V=[...document.querySelectorAll('.view article')],F=[...document.querySelectorAll('[data-f]')];
const show=i=>{N.forEach((n,k)=>n.setAttribute('aria-pressed',k===i));V.forEach((v,k)=>v.hidden=k!==i)};N.forEach((n,i)=>n.onclick=()=>{show(i);history.replaceState(null,'','#'+V[i].id);if(innerWidth<=860)scr.scrollIntoView({block:'start',behavior:'smooth'})});show(0);
F.forEach(f=>f.onclick=()=>{F.forEach(x=>x.setAttribute('aria-pressed',x===f));N.forEach(n=>n.hidden=f.dataset.f!=='all'&&!n.dataset.k.split(' ').includes(f.dataset.f));if(N.find(n=>n.getAttribute('aria-pressed')==='true').hidden){show(N.findIndex(n=>!n.hidden))}});go();
