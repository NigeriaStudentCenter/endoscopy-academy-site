// Loads the plain-text course files in /data into window.EA
var EA={bank:[],all:[],files:['school1','school2','school3','school4','school56','assess','scenarios','governance','films','questions1','questions3'],
schools:[
['Professional Endoscopy Nursing','Admission to discharge: assessment, consent, sedation, monitoring, emergencies and specimens.',120],
['Procedures and Clinical Assistance','26 procedures, from gastroscopy to POEM, written for the person assisting.',90],
['Decontamination and Infection Prevention','The scope journey, mapped to HTM 01-06, with failure drills.',60],
['Equipment and Technical Operations','Towers, scopes, washers and electrosurgery, linked to maker instructions.',80],
['Inspection, Accreditation and Quality','JAG, CQC, evidence, interviews and adapting for Nigeria.',40],
['Leadership and Management','Staffing, risk, budgets, incidents and culture for unit leaders.',40]],
esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
lessons(school,t){t.trim().split(/\n(?=## )/).forEach(b=>{const L=b.split('\n'),h=L.shift().slice(3).split(' | '),l={school,id:h[0].split(' ')[0],title:h[0].slice(h[0].indexOf(' ')+1),hours:+h[1]||0,sims:[],anims:[],refs:[],aim:'',blocks:[]};
 h.slice(2).forEach(x=>{const[k,v]=x.split(':');const a=v.split(',').map(s=>s.trim());if(k==='sims')l.sims=a;if(k==='anim')l.anims=a;if(k==='refs')l.refs=a});
 L.forEach(x=>{if(!x.trim())return;const c=x.slice(0,2),r=x.slice(2);if(c==='> ')l.aim=r;else if(c==='# ')l.blocks.push(['h',r]);else if(c==='- '){const p=l.blocks[l.blocks.length-1];p&&p[0]==='l'?p[1].push(r):l.blocks.push(['l',[r]])}else if(c==='! ')l.blocks.push(['w',r]);else if(c==='? ')l.blocks.push(['q',r]);else l.blocks.push(['p',x])});EA.all.push(l)})},
procs(t){t.trim().split(/\n(?=## )/).forEach(b=>{const L=b.split('\n'),h=L.shift().slice(3).split(' | '),l={school:2,id:h[0].split(' ')[0],title:h[0].slice(h[0].indexOf(' ')+1),tier:h[1],hours:+h[2],sims:[],anims:[],refs:['bsg','jag'],aim:'',blocks:[],proc:{}};
 h.slice(3).forEach(x=>{const[k,v]=x.split(':');const a=v.split(',').map(s=>s.trim());if(k==='sims')l.sims=a;if(k==='anim')l.anims=a;if(k==='refs')l.refs=[...new Set([...l.refs,...a])]});
 L.forEach(x=>{if(!x.trim())return;if(x.startsWith('! ')){l.blocks.push(['w',x.slice(2)]);return}const i=x.indexOf(':');l.proc[x.slice(0,i)]=x.slice(i+1).trim()});
 l.aim='Assist with '+(/^[A-Z]{2}/.test(l.title)?l.title:l.title[0].toLowerCase()+l.title.slice(1))+' safely and know when to stop.';EA.all.push(l)})},
questions(m,t){t.trim().split('\n').forEach((x,i)=>{const p=x.split('|');EA.bank.push({id:'p'+m+'-'+(i+1),m,q:p[0],o:p.slice(1,5),why:p[5]})})},
finish(){EA.derive();EA.derive2();}};
