import fs from 'fs';import vm from 'vm';
const h=fs.readFileSync(new URL('../js/content.js',import.meta.url),'utf8');
globalThis.window=globalThis;vm.runInThisContext(h);
for(const f of EA.files)vm.runInThisContext(fs.readFileSync(new URL('../data/'+f+'.js',import.meta.url),'utf8'),{filename:f});
for(const f of ['simdata','simharder'])vm.runInThisContext(fs.readFileSync(new URL('../js/'+f+'.js',import.meta.url),'utf8'));
EA.finish();EA.animIds='digest,ogd,colon,findings,sedation,capno,chain,biofilm,channels,trace,polyp,emr,banding,ercp,angle,consent'.split(',');
const bad=[];const need=(c,m)=>{if(!c)bad.push(m)};
const written=EA.bank.filter(b=>!b.auto);let L=0,harderMissing=0;
for(const b of EA.bank){need(b.o.length===4&&new Set(b.o).size===4,'options '+b.id);need(b.why,'why '+b.id);need(b.m>=1&&b.m<=12,'module '+b.id)}
for(const b of written){const l=b.o.map(x=>x.length);if(l[0]===Math.max(...l)){L++}}
need(new Set(EA.bank.map(b=>b.id)).size===EA.bank.length,'duplicate ids');
const less=new Set(EA.all.map(l=>l.id));
for(const o of EA.osce)need(less.has(o.lesson),'osce lesson '+o.title);
for(const k in EA.inspect)for(const q of EA.inspect[k])need(less.has(q[2]),'inspect '+q[2]);
for(const l of EA.all){for(const r of l.refs)need(EA.refs[r],'ref '+l.id+' '+r);for(const s of l.sims)need(!EA.simIds||EA.simIds.includes(s),'sim '+l.id+' '+s);for(const a of l.anims)need(!EA.animIds||EA.animIds.includes(a),'anim '+l.id+' '+a)}
for(const m of EA.modules)need(less.has(m.lesson),'module lesson '+m.title);
const eq=new Set(EA.equipment.map(e=>e.id));for(const m of EA.manuals)for(const e of m.eq)need(eq.has(e),'manual eq '+e);for(const v of EA.videos)need(eq.has(v.eq),'video eq '+v.eq);
for(const e of EA.equipment)need(EA.manuals.some(m=>m.eq.includes(e.id)),'no manual row '+e.id);
const ys=new Set();for(const f of EA.mfilms){need(/^[\w-]{11}$/.test(f.y)&&!ys.has(f.y),'film id '+f.y);ys.add(f.y);need('efo'.includes(f.match)&&'sto'.includes(f.kind)&&f.sec>0,'film '+f.y);for(const e of f.eq)need(eq.has(e),'film eq '+f.y+' '+e);for(const l of f.lessons)need(less.has(l),'film lesson '+f.y+' '+l)}
for(const k in EA.modFilms)for(const y of EA.modFilms[k])need(ys.has(y),'module film '+y);
console.log({films:ys.size,lessons:EA.all.length,hours:EA.all.reduce((a,l)=>a+l.hours,0),questions:EA.bank.length,written:written.length,longestIsRight:L,jag:EA.jag.length,sops:EA.sops.length,forms:EA.forms.length,osce:EA.osce.length,scenarios:EA.scenarios.length,equipment:EA.equipment.length,manuals:EA.manuals.length,videos:EA.videos.length});
console.log([1,2,3,4,5,6].map(s=>'S'+s+':'+EA.all.filter(l=>l.school===s).length+'/'+EA.all.filter(l=>l.school===s).reduce((a,l)=>a+l.hours,0)+'h').join(' '));
console.log(bad.length?bad:'all checks passed');process.exit(bad.length?1:0);
