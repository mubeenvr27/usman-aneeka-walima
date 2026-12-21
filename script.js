document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=document.querySelectorAll('.reveal');
if(!('IntersectionObserver'in window)||reduced){reveals.forEach(el=>el.classList.add('visible'))}
else {const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.08});reveals.forEach(el=>io.observe(el))}
const target = new Date('2027-01-17T13:30:00+05:00').getTime();
function tick(){
 const ms=target-Date.now(), remaining=Math.max(0,Math.floor(ms/1000));
 if(ms<=0)document.getElementById('countLabel').textContent='The day of celebration';
 [['days',Math.floor(remaining/86400)],['hours',Math.floor(remaining%86400/3600)],['minutes',Math.floor(remaining%3600/60)],['seconds',remaining%60]].forEach(([id,value])=>document.getElementById(id).textContent=String(value).padStart(2,'0'));
}
tick(); setInterval(tick,1000);
if(!reduced){const dust=document.querySelector('.dust');let seed=19;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 for(let i=0;i<22;i++){const b=document.createElement('b');b.style.left=10+rand()*80+'%';b.style.top=14+rand()*72+'%';b.style.animationDelay=-rand()*9+'s';b.style.animationDuration=5+rand()*6+'s';dust.append(b)}}
let toastTimer;
function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
async function share(){
 const url=location.protocol.startsWith('http')?location.href.split('#')[0]:null;
 const text='You are warmly invited to the Walima Reception of Dr. Muhammad Usman & Aneeka Hafeez. Sunday, 17 January 2027 • Lunch at 1:30 PM • Veranda Noir, Main MPS Road, opposite Bloomfield School, Multan.';
 if(navigator.share && url){try{await navigator.share({title:'Usman & Aneeka — Walima Invitation',text,url});return}catch(e){if(e.name==='AbortError')return}}
 const message=text+(url?'\n'+url:'');
 if(url && navigator.clipboard){try{await navigator.clipboard.writeText(url);toast('Invitation link copied');return}catch(e){}}
 window.open('https://wa.me/?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
}
document.querySelectorAll('[data-share]').forEach(el=>el.addEventListener('click',share));
