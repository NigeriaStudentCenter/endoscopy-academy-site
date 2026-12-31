// Plays the makers' films inside the page. The YouTube player loads only after a tap.
const NOPLAY=!!window.claude||location.protocol==='file:';
const FK={s:'Step by step',t:'Full training',o:'Overview'},FM={e:['This model','ok'],f:['Same family',''],o:['Different model','warn']};
const mins=s=>s<90?s+' seconds':Math.round(s/60)+' minutes';
const filmOf=y=>EA.mfilms.find(f=>f.y===y),YT='https://www.youtube-nocookie.com';
const filmCard=(f,m=true)=>{const v=S.vid[f.y]||{};return`<article class="mf" data-y="${f.y}"><div class="mfv">${NOPLAY?`<a class="mfp" href="https://www.youtube.com/watch?v=${f.y}" target="_blank" rel="noopener" aria-label="Watch ${esc(f.maker)}: ${esc(f.title)} on YouTube"><span>Watch on YouTube</span></a>`:`<button class="mfp" aria-label="Play ${esc(f.maker)}: ${esc(f.title)}"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/${f.y}/hqdefault.jpg"><span>Play</span></button>`}</div><h3>${esc(f.title)}</h3><p>${tag(FK[f.kind])} ${m?tag(...FM[f.match]):''} <span class="mfd">${v.done?tag('Watched','ok'):''}</span></p><p><small>${esc(f.maker)}. ${mins(f.sec)}, ${f.year}. Published by ${esc(f.ch)}.</small></p><p><small>${esc(f.note)}</small></p></article>`};
const filmGrid=(a,m)=>`${NOPLAY?'<p><small>This private copy cannot play video from other sites, so films open on YouTube here. On the academy\'s own web address they play in the page.</small></p>':''}<div class="mfs">${a.map(f=>filmCard(f,m)).join('')}</div>`;
const filmsFor=id=>EA.mfilms.filter(f=>f.eq.includes(id)).sort((a,b)=>'efo'.indexOf(a.match)-'efo'.indexOf(b.match)||'sto'.indexOf(a.kind)-'sto'.indexOf(b.kind));
document.addEventListener('click',e=>{const b=e.target.closest('button.mfp');if(!b)return;const c=b.closest('.mf'),f=filmOf(c.dataset.y),box=b.parentNode;
 $$('.mfv iframe').forEach(i=>{const o=i.closest('.mf');o.replaceWith(Object.assign(document.createElement('div'),{innerHTML:filmCard(filmOf(o.dataset.y),!!o.querySelector('.tag+.tag'))}).firstChild)});
 $$('audio').forEach(a=>a.pause());const at=(S.vid[f.y]||{}).t||0;
 const i=document.createElement('iframe');i.title=f.maker+': '+f.title;i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;i.referrerPolicy='strict-origin-when-cross-origin';
 i.src=`${YT}/embed/${f.y}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&cc_load_policy=1&origin=${encodeURIComponent(location.origin)}${at>20?'&start='+at:''}`;
 i.onload=()=>i.contentWindow&&i.contentWindow.postMessage(JSON.stringify({event:'listening',id:f.y}),YT);box.replaceChildren(i);i.focus()});
// Remember the place reached, and mark a film watched when nine tenths of it has really been played
const seen={};addEventListener('message',e=>{if(e.origin!==YT)return;const i=$$('.mfv iframe').find(i=>i.contentWindow===e.source);if(!i)return;let d;try{d=JSON.parse(e.data)}catch(x){return}
 const c=i.closest('.mf'),y=c.dataset.y,f=filmOf(y);
 if(d.event==='onError'){c.querySelector('.mfv').innerHTML=`<div class="mfx"><p><b>This film did not play.</b> The maker may have removed it or changed its settings.</p><a href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener">Try it on YouTube</a></div>`;return}
 const t=d.info&&d.info.currentTime;if(typeof t!=='number')return;const k=Math.floor(t),s=seen[y]||(seen[y]=new Set((S.vid[y]||{}).s||[]));const b=Math.floor(k/5);if(s.has(b))return;s.add(b);
 const v=S.vid[y]||(S.vid[y]={});v.t=k>f.sec-15?0:k;if(!v.done){v.s=[...s];if(s.size>=Math.floor(f.sec/5)*.9){v.done=today();delete v.s;c.querySelector('.mfd').innerHTML=tag('Watched','ok');toast('Film marked as watched')}}save()});
