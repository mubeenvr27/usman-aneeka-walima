(() => {
 const root=document.documentElement, body=document.body, opening=document.querySelector('#opening'), site=document.querySelector('#site'), seal=document.querySelector('#open-envelope'), skip=document.querySelector('#skip-envelope'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 root.classList.add('js');
 let isOpening=false;
 function ready(){root.classList.add('ready')}
 function showOpening(){isOpening=false;opening.classList.remove('opening-now','exiting');opening.hidden=false;body.classList.add('locked');site.inert=true;root.classList.remove('ready');setTimeout(()=>seal.focus({preventScroll:true}),50)}
 function closeOpening(animate){if(isOpening)return;isOpening=true;site.inert=false;ready();try{sessionStorage.setItem('walima-seal-v2','opened')}catch{};let t=animate&&!reduce?1100:0;
 if(t){opening.classList.add('opening-now');setTimeout(()=>opening.classList.add('exiting'),t)}
 setTimeout(()=>{opening.hidden=true;body.classList.remove('locked');opening.classList.remove('opening-now','exiting');site.inert=false;document.querySelector('.hero-title').setAttribute('tabindex','-1');document.querySelector('.hero-title').focus({preventScroll:true});},t+(t?800:0))}
 let first=true;try{first=sessionStorage.getItem('walima-seal-v2')!=='opened'}catch{}
 if(first && !location.hash && !reduce)showOpening();else ready();
 seal.addEventListener('click',()=>closeOpening(true));skip.addEventListener('click',()=>closeOpening(false));
 document.getElementById('replay-opening').addEventListener('click',()=>{window.scrollTo({top:0,behavior:'instant'});showOpening()})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!opening.hidden)closeOpening(false);if(e.key==='Tab'&&!opening.hidden){let last=skip;if(e.shiftKey&&document.activeElement===seal){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();seal.focus()}}});
 const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.1});reveals.forEach(e=>observer.observe(e))}else reveals.forEach(e=>e.classList.add('visible'));
 if(!reduce){for(const wrap of document.querySelectorAll('.opening-particles,.art-sparkles')){let n=wrap.classList.contains('opening-particles')?28:15;for(let i=0;i<n;i++){let dot=document.createElement('i'),r=Math.random;dot.style.left=r()*100+'%';dot.style.top=r()*100+'%';dot.style.setProperty('--p-size',2+5*r()+'px');dot.style.setProperty('--duration',5+8*r()+'s');dot.style.setProperty('--delay',-12*r()+'s');wrap.appendChild(dot)}}}
 const progress=document.querySelector('#reading-progress');
 let pending=false;function updateProgress(){let max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';pending=false}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(updateProgress)}},{passive:true});updateProgress();
 const target=new Date('2027-01-17T13:30:00+05:00').getTime();
 function tick(){let diff=target-Date.now(),s=Math.max(0,Math.floor(diff/1000));if(diff<=0)document.querySelector('.count-panel>.overline').textContent='The day of celebration';[['days',Math.floor(s/86400)],['hours',Math.floor(s%86400/3600)],['minutes',Math.floor(s%3600/60)],['seconds',s%60]].forEach(([id,num])=>{let el=document.getElementById(id),val=String(num).padStart(2,'0');if(el.textContent!==val){el.textContent=val;if(!reduce){el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')}}})}
 tick();setInterval(tick,1000);
 let toastTimeout;function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('show'),2800)}
 const liveURL='https://mubeenvr27.github.io/usman-aneeka-walima/';
 const invitationText='You are warmly invited to the Walima Reception of Dr. Muhammad Usman & Aneeka Hafeez. Sunday, 17 January 2027 · Lunch at 1:30 PM · Veranda Noir, Multan.';
 const url=location.protocol.startsWith('http')?location.href.split('#')[0]:liveURL;
 document.querySelector('#wa-share').href='https://wa.me/?text='+encodeURIComponent(invitationText+'\n'+url);
 async function copy(value,success){try{await navigator.clipboard.writeText(value);toast(success)}catch{window.prompt('Copy this text:',value)}}
 async function share(){if(navigator.share){try{await navigator.share({title:'Usman & Aneeka — Walima Invitation',text:invitationText,url});return}catch(e){if(e.name==='AbortError')return}}await copy(url,'Invitation link copied')}
 document.querySelectorAll('[data-share]').forEach(el=>el.addEventListener('click',share));document.getElementById('copy-address').addEventListener('click',()=>copy('Veranda Noir, Main MPS Road, Opposite Bloomfield School, Multan, Pakistan','Venue address copied'));
})();
