// State, storage, routing and small helpers
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=EA.esc;
const KEY='endoscopy-academy-v1';
const blank=()=>({name:'',role:0,done:{},ex:{},sim:{},cs:{},st:{},cf:{},wb:{},jag:{},capa:[],aud:[],ack:{},asset:null,staff:null,vid:{},val:{},test:{},cert:[],scope:'',v:1});
let S=blank();
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&typeof x==='object')S=Object.assign(blank(),x)}catch(e){}
// truth(), keepLocal() and changed() are in account.js
function save(){truth();S.at=Date.now();keepLocal();changed()}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const nice=d=>{if(!/^\d{4}-\d\d-\d\d$/.test(d||''))return'';const[y,m,a]=d.split('-').map(Number);return new Date(y,m-1,a).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const bar=(v,l)=>`<div class="bar100" role="img" aria-label="${esc(l||v+'%')}"><i style="width:${v}%"></i></div>`;
const tag=(t,c='')=>`<span class="tag ${c}">${esc(t)}</span>`;
const hid=id=>String(id).replaceAll('.','-');
async function saveFile(name,data,type='text/csv'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Downloading '+name)}
const csv=rows=>'\ufeff'+rows.map(r=>r.map(x=>{x=String(x??'');return'"'+(/^\s*[=+@\-]/.test(x)?"'":'')+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
const page=(title,body)=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:11pt/1.5 system-ui,sans-serif;max-width:800px;margin:30px auto;padding:0 20px;color:#1e0d42}h1{font-size:22pt;line-height:1.1}h2{font-size:14pt;margin-top:1.6em}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px;text-align:left;vertical-align:top}.line{border-bottom:1px solid #777;height:28px}.box{border:3px solid #1e0d42;padding:40px;text-align:center}small{color:#555}tr,li{break-inside:avoid}</style>${body}<hr><small>Endoscopy Academy, release 1.0 pilot. Exported ${new Date().toLocaleString('en-GB')}. Clinical approval pending. Not for patient records.</small></html>`;
// identifiers must never be stored or sent
const looksPersonal=t=>/\b\d{3}[ -]?\d{3}[ -]?\d{4}\b/.test(t)||/\b(nhs|hospital|record|mrn)\s*(no|number|num|#)?\.?\s*:?\s*\d{4,}/i.test(t)||/\b(dob|date of birth|born on)\b.{0,12}\d/i.test(t)||/\b[\w.+-]+@[\w-]+\.\w+/.test(t)||/\bmy patient(?:'s name)? is (?:called |named )?(?!a |an |the |in |on |not |now |very |having |still |at |sedated|unwell|bleeding|breathing)[A-Z][a-z]+ [A-Z][a-z]+/.test(t);
const looksUrgent=t=>/\b(real|actual|live) (patient|person)\b/i.test(t)||/\b(right now|happening now|at this moment)\b/i.test(t)&&/patient|breath|bleed|collaps|unrespons/i.test(t)||/\bmy patient\b.{0,60}\b(not breathing|stopped breathing|collapsed|unresponsive|arrest|bleeding (a lot|heavily)|turning blue)\b/i.test(t);
const looksDistress=t=>/\b(kill myself|suicid|end my life|want to die|self[- ]harm|hurt myself)\b/i.test(t);
const URGENT='Stop this exercise. If a real patient is unwell, call your local emergency number now (2222 in most NHS hospitals, 999 or 112 outside hospital), get help to the bedside and follow your local protocol. This app cannot help with live care.';
const PRIVATE='That looks like it may contain details that identify a real person, so it was not sent or saved. Please remove names, dates of birth, contact details and record numbers, then try again with a made-up case.';
const DISTRESS='I am sorry you are feeling this way. Please talk to someone now. If you are in danger, call 999 or 112. In the UK and Ireland you can call Samaritans free at any time on 116 123. In Nigeria call 112. Please also tell a person you trust, or your occupational health team, today.';
const guard=t=>looksDistress(t)?DISTRESS:looksUrgent(t)?URGENT:looksPersonal(t)?PRIVATE:null;
// router
const routes=[];const route=(re,area,fn)=>routes.push({re,area,fn});
const areas={learn:['Learn',[['my-dashboard','My dashboard','any'],['schools','Six schools'],['modules','12 guided modules'],['animations','Animations'],['cases','Patient cases'],['workbooks','Workbooks'],['glossary','Glossary']]],
practise:['Practise',[['lab','Simulations'],['tour','3D department'],['models','3D equipment']]],
assess:['Assess',[['passport','Passport'],['exams','Exams'],['results','My results','any'],['stations','20 stations'],['forms','Workplace forms'],['assess','Assess someone','assessor'],['certificates','Certificates']]],
equipment:['Equipment',[['library','Equipment'],['manuals','Manuals'],['videos','Maker films'],['assets','Asset register']]],
inspect:['Inspect',[['readiness','Readiness'],['standards','80 JAG standards'],['cqc','CQC'],['audits','Audits'],['evidence','Evidence folders'],['inspector','Virtual inspector']]],
manage:['Manage',[['dashboard','Dashboard','demo'],['staff','Staff','demo'],['team','Training','lead'],['report','Training report','lead'],['answers','Exam answers','manager'],['actions','Actions'],['sops','60 procedures'],['audit-log','Audit log','manager'],['requests','Unit requests','owner'],['approval','Approval']]],
tutor:['Tutor',[['ask','Ask the tutor'],['examiner','Clinical examiner'],['ai-tests','Safety tests']]]};
let cleanup=[];const onLeave=f=>cleanup.push(f);
let first=true;
function go(){
 const h=decodeURIComponent(location.hash.slice(1))||'home';if(h==='main-content')return;
 cleanup.forEach(f=>{try{f()}catch(e){}});cleanup=[];
 const r=routes.find(r=>r.re.test(h))||routes.find(r=>r.re.test('home')),m=h.match(r.re)||[];
 $('#nav').innerHTML=Object.entries(areas).map(([k,a])=>`<a href="#${a[1].find(x=>!x[2]||x[2]==='demo'&&can('demo')||x[2]==='lead'&&can('lead')||x[2]==='any'&&can('any')&&myTasks().some(t=>!t.done))[0]}" ${r.area===k?'aria-current="true"':''}>${a[0]}</a>`).join('');
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 $('#sub').innerHTML=areas[r.area]?areas[r.area][1].filter(x=>!x[2]||can(x[2])).map(([u,t])=>`<a href="#${u}" ${h===u?'aria-current="page"':''}>${t}</a>`).join(''):'';
 const el=$('#main-content');el.innerHTML='';
 try{r.fn(el,...m.slice(1))}catch(e){console.error(e);el.innerHTML='<section class="band"><h1>This page did not open</h1><p>Please go back to the start and try again.</p><a class="btn" href="#home">Go to the start</a></section>'}
 if(!first){scrollTo(0,0);el.focus({preventScroll:true})}first=false}
addEventListener('hashchange',go);
document.addEventListener('click',e=>{if(e.target.id==='menu'){const o=$('#nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)}const g=e.target.closest('a[href^="#"]');if(g&&g.getAttribute('href')===location.hash)go()});
const lesson=id=>EA.all.find(l=>l.id===id);
const refLinks=ids=>'<ul>'+ids.map(r=>{const x=EA.refs[r];return`<li>${x[1]?`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`:esc(x[0])} <small>(${esc(x[2])})</small></li>`}).join('')+'</ul>';
// one multiple-choice item. cb(correct)
function mcq(el,q,opts,why,cb){const order=shuffle(opts.map((t,i)=>[t,i]));el.innerHTML=`<p><b>${esc(q)}</b></p><div class="opts">${order.map(([t,i])=>`<button data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
 $$('.opts button',el).forEach(b=>b.onclick=()=>{const ok=b.dataset.i==='0';$$('.opts button',el).forEach(x=>{x.disabled=true;if(x.dataset.i==='0')x.classList.add('right')});if(!ok)b.classList.add('wrong');$('.fb',el).innerHTML=`<div class="note ${ok?'ok':'bad'}"><b>${ok?'Correct.':'Not the safest answer.'}</b> ${esc(why)}</div>`;cb&&cb(ok)})}
// scores
const scores=()=>{const ex=EA.modules.map(m=>S.ex[m.n]?.best||0),k=ex.reduce((a,b)=>a+b,0)/12;
 const sm=EA.sims.map(s=>S.sim[s.id]||0),si=sm.reduce((a,b)=>a+b,0)/sm.length;const cs=pct(EA.scenarios.filter(c=>S.cs[c.id]===1).length,50);
 const all=[...EA.osce,...EA.forms],pr=pct(all.filter(o=>practical(o)==='signed').length,all.length);const wb=pct(EA.workbooks.flatMap((w,i)=>w.map((_,j)=>S.wb[(i+1)+'-'+j])).filter(x=>x&&x.trim().length>15).length,60);
 return{know:Math.round(k),sim:Math.round(si),cases:cs,prac:pr,port:wb,total:Math.round(k*.2+si*.2+cs*.15+pr*.35+wb*.1),hold:all.filter(o=>practical(o)==='hold').length}};
// practical result: critical items decide first
function practical(o){const r=(o.id[0]==='s'?S.st:S.cf)[o.id];if(!r)return'none';const c=o.crit.map((_,i)=>r['c'+i]||0),s=o.sup.map((_,i)=>r['s'+i]||0);
 if(c.some(x=>x>1))return'hold';if([...c,...s].every(x=>!x))return'none';if(s.some(x=>x>1))return'repeat';if([...c,...s].includes(0))return'part';return r.assessor&&r.date?'signed':'review'}
const PR={none:['Not started',''],part:['Incomplete','warn'],repeat:['Repeat needed','warn'],hold:['Safety hold','bad'],review:['Needs assessor name and date','warn'],signed:['Signed by assessor','ok']};
