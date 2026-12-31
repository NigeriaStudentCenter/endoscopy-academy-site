// Small script for the hospital page and the guides.
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const API=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://localhost:4392/api/':'https://func-endoscopy-academy.azurewebsites.net/api/';
// only one film plays at a time
document.addEventListener('play',e=>$$('video').forEach(v=>v!==e.target&&v.pause()),true);
const T=$$('[role=tab]');const pick=(i,f)=>{T.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1;$('#'+t.getAttribute('aria-controls')).hidden=k!==i});if(f)T[i].focus()};
T.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+T.length)%T.length,true)}}});
const R=$('.route');if(R)if('IntersectionObserver'in window)new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){R.classList.add('on');o.disconnect()}},{threshold:.4}).observe(R);else R.classList.add('on');
const f=$('#ask');if(f)f.onsubmit=async e=>{e.preventDefault();const box=$('.e',f),b=$('button',f),say=(t,el)=>{box.innerHTML='<div class="note bad gap" role="alert"></div>';box.firstChild.textContent=t;el&&el.focus()};box.innerHTML='';
 const miss=[...f.elements].find(x=>x.required&&!x.value.trim());if(miss)return say('Please fill in: '+miss.closest('label').firstChild.textContent.trim()+'.',miss);if(!f.email.checkValidity())return say('Please check your email address.',f.email);if(!f.agree.checked)return say('Please tick the box so that we may contact you.',f.agree);
 b.disabled=true;b.textContent='Sending...';try{const v=k=>f[k].value.trim(),r=await fetch(API+'enquire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({hospital:v('hospital'),unit:v('unit'),country:v('country'),staff:v('staff'),name:v('person'),job:v('job'),email:v('email'),note:v('note'),website:f.website.value,agree:f.agree.checked})}),j=await r.json();if(!r.ok)throw Error(j.message);
  f.innerHTML='<h3 tabindex="-1"></h3><p>We will reply to the email address you gave. While you wait, you can <a href="../">look around the academy</a> or <a href="../guide/#managers">watch the films for managers</a>.</p>';$('h3',f).textContent=j.message;$('h3',f).focus()}
 catch(x){say(x instanceof TypeError?'We could not send your request. Check your connection and try again.':x.message);b.disabled=false;b.textContent='Send my request'}};
// guides: mark the part you are reading
const W=$$('.who a');if(W.length){const set=()=>{const y=W.map(a=>$(a.hash).getBoundingClientRect().top),i=Math.max(0,y.findLastIndex(t=>t<200));W.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};addEventListener('scroll',set,{passive:true});set();$('#pr').onclick=()=>print()}})();
