(async()=>{
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='Copied ✓'}catch{b.textContent='Copy failed'}setTimeout(()=>b.textContent=b.dataset.label,1800)};
 let skills=[],routes=[],thumbs=[];
 const bySlug={};
 // ---- detail dialog (shared: skills, routes, thumbnails) ----
 const dlg=document.createElement('dialog');dlg.id='prompt-detail';dlg.setAttribute('aria-labelledby','pd-title');
 dlg.innerHTML=`<div class="pd-head"><div><span class="tag" id="pd-cat"></span><span class="tag" id="pd-cost"></span><h3 id="pd-title"></h3><p id="pd-what"></p></div><button type="button" id="pd-close" aria-label="Close">✕</button></div>
 <div id="pd-extra"></div>
 <div class="pd-req"><b>Required skills — install first</b><div id="pd-req-list"></div></div>
 <div class="pd-actions"><button type="button" class="copy-btn" id="pd-copy">Copy full detailed prompt</button><span id="pd-len"></span></div>
 <pre id="pd-prompt" tabindex="0"></pre>`;
 document.body.appendChild(dlg);
 let currentPrompt='';
 const openDetail=(item,hash)=>{
   currentPrompt=item.prompt||'';
   dlg.querySelector('#pd-title').textContent=item.name;
   dlg.querySelector('#pd-cat').textContent=item.category||'Viral Video Studio';
   const cost=dlg.querySelector('#pd-cost');cost.textContent=item.cost||'Free · local';
   cost.className='tag '+(/paid|key|gpu|engine/i.test(item.cost||'')?'cost-paid':'cost-free');
   dlg.querySelector('#pd-what').textContent=item.what||'';
   // optional curated extras: reference links, sample, generation steps
   const extra=dlg.querySelector('#pd-extra');let eh='';
   const refs=(item.reference||[]).filter(r=>r&&/^https:\/\//.test(r.url||''));
   if(refs.length)eh+=`<div class="pd-sec"><b>Reference</b><ul class="pd-refs">${refs.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label||r.url)}</a></li>`).join('')}</ul></div>`;
   const sm=item.sample;
   if(sm&&sm.src)eh+=`<div class="pd-sec"><b>Sample</b><div class="pd-sample"><video class="${sm.aspect==='16:9'?'wide':''}" controls playsinline preload="metadata" ${sm.poster?`poster="${esc(sm.poster)}"`:''} src="${esc(sm.src)}"></video><div><p class="pd-sample-label">${esc(sm.label||'Sample video')}</p>${sm.note?`<p class="pd-sample-note">${esc(sm.note)}</p>`:''}</div></div></div>`;
   const dl=item.download;
   if(dl&&dl.url)eh+=`<div class="pd-sec"><b>Skill file</b><p class="pd-download"><a class="copy-btn pd-download-btn" href="${esc(dl.url)}" download>${esc(dl.label||'Download skill file')}</a></p>${dl.note?`<p class="pd-sample-note">${esc(dl.note)}</p>`:''}</div>`;
   const tech=item.techniques||[];
   if(tech.length)eh+=`<div class="pd-sec"><b>How the video gets generated</b><ol class="pd-steps">${tech.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div>`;
   extra.innerHTML=eh;
   dlg.querySelector('#pd-len').textContent=currentPrompt.length.toLocaleString()+' characters · fully detailed';
   const req=item.requires||[];
   dlg.querySelector('#pd-req-list').innerHTML=req.length?req.map(r=>{
     const s=bySlug[r];const nm=s?s.name:r;const cst=s?s.cost:'';
     return `<button type="button" class="req-chip" data-req="${esc(r)}">${esc(nm)}${cst?' · '+esc(cst):''}</button>`}).join('')
     :'<span>No companion skills needed.</span>';
   dlg.querySelectorAll('.req-chip').forEach(b=>b.onclick=()=>{const s=bySlug[b.dataset.req];if(s)openDetail(s,'#skills/'+s.slug)});
   const pre=dlg.querySelector('#pd-prompt');pre.textContent=currentPrompt;pre.scrollTop=0;
   if(hash&&location.hash!==hash)history.replaceState(null,'',hash);
   if(!dlg.open)dlg.showModal();
 };
 dlg.querySelector('#pd-close').onclick=()=>dlg.close();
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener('close',()=>{const v=dlg.querySelector('video');if(v)v.pause();if(/^#(skills|routes|thumbnails)\//.test(location.hash))history.replaceState(null,'','#skills')});
 const copyBtn=dlg.querySelector('#pd-copy');copyBtn.dataset.label=copyBtn.textContent;
 copyBtn.onclick=()=>copy(currentPrompt,copyBtn);

 // ---- studio thumbnails ----
 try{
  thumbs=await(await fetch('./thumbnails/studio/manifest.json')).json();
  const g=document.getElementById('studio-thumb-grid'),c=document.getElementById('studio-thumb-count');
  if(c)c.textContent=thumbs.length+' studio thumbnail designs · plus 133 explainer style covers above · click any design for its detailed prompt';
  g.innerHTML=thumbs.map((x,i)=>`<article class="thumb-card ${x.format==='16:9'?'wide':''}"><img loading="lazy" src="./thumbnails/studio/${esc(x.file)}" alt="${esc(x.name)} thumbnail"><div class="thumb-body"><b>${esc(x.name)}</b><span>${esc(x.format)} · “${esc(x.hook)}”</span><br><button class="copy-btn view-btn" data-i="${i}">View detailed prompt</button></div></article>`).join('');
  g.querySelectorAll('.view-btn').forEach(b=>b.onclick=()=>{const x=thumbs[+b.dataset.i];
    openDetail({name:x.name+' Thumbnail',category:'Studio Thumbnail Library',cost:'Free · local',what:x.format+' · hook “'+x.hook+'”',requires:x.requires,prompt:x.prompt},'#thumbnails/'+x.file.replace(/\.[^.]+$/,''))});
 }catch(e){}
 // ---- routes ----
 try{
  routes=await(await fetch('./routes-data.json')).json();
  const strip=document.getElementById('make-strip');
  if(strip)strip.innerHTML=routes.map((r,i)=>`<div class="make-card"><b>${esc(r.name)}</b><p>${esc(r.what)}</p><div class="combo">${esc(r.combo)}</div><button class="copy-btn view-btn" data-i="${i}">View detailed prompt</button></div>`).join('');
  strip&&strip.querySelectorAll('.view-btn').forEach(b=>b.onclick=()=>{const r=routes[+b.dataset.i];
    openDetail({name:r.name,category:'Viral Video Workflows',cost:'Free routes first',what:r.what,requires:r.requires,prompt:r.prompt},'#routes/'+r.slug)});
 }catch(e){}
 // ---- skills library ----
 try{
  skills=await(await fetch('./skills-data.json')).json();
  skills.forEach(s=>bySlug[s.slug]=s);
  const grid=document.getElementById('skill-grid'),tools=document.getElementById('skill-tools'),count=document.getElementById('skill-count');
  const cats=['All',...new Set(skills.map(s=>s.category))];let cat='All',q='',shown=60;
  tools.innerHTML=`<input id="skill-q" type="search" placeholder="Search ${skills.length} skills — clipping, animation, game, captions, documentary…">`+cats.map(c=>`<button class="chip ${c==='All'?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const render=()=>{
   const list=skills.filter(s=>(cat==='All'||s.category===cat)&&(!q||(s.name+' '+s.slug+' '+s.category+' '+s.what).toLowerCase().includes(q)));
   count.textContent=list.length+' of '+skills.length+' skills shown · free routes first · click a skill for its full detailed prompt';
   grid.innerHTML=list.slice(0,shown).map(s=>`<article class="skill-card${s.featured?' featured':''}" data-slug="${esc(s.slug)}" tabindex="0" role="button" aria-label="View detailed prompt for ${esc(s.name)}"><span class="tag">${esc(s.category)}</span><span class="tag ${/paid|key|gpu|engine/i.test(s.cost)?'cost-paid':'cost-free'}">${esc(s.cost)}</span>${s.featured?'<span class="tag featured-tag">★ Featured · Tested</span>':''}<h3>${esc(s.name)}</h3><p>${esc(s.what)}</p>${(s.chips||[]).length?`<div class="genre-chips">${s.chips.map(c=>`<span class="tag genre-chip">${esc(c)}</span>`).join('')}</div>`:''}${s.sample?`<p class="sample-note">▶ Tested sample inside — click to watch</p>`:''}<button class="copy-btn view-btn">View detailed prompt</button></article>`).join('')
     +(list.length>shown?`<button class="chip" id="skill-more" style="grid-column:1/-1">Show more skills (${list.length-shown} remaining)</button>`:'')
     ||'<p>No skills match.</p>';
   grid.querySelectorAll('.skill-card').forEach(card=>{
     const open=()=>{const s=bySlug[card.dataset.slug];if(s)openDetail(s,'#skills/'+s.slug)};
     card.onclick=open;card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
   });
   const more=document.getElementById('skill-more');if(more)more.onclick=()=>{shown+=120;render()};
  };
  tools.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;shown=60;tools.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));render()});
  tools.querySelector('#skill-q').oninput=e=>{q=e.target.value.toLowerCase();shown=60;render()};
  render();
  // deep links: #skills/<slug> #routes/<slug> #thumbnails/<name>
  const deep=()=>{
    const m=location.hash.match(/^#(skills|routes|thumbnails)\/(.+)$/);if(!m)return;
    if(m[1]==='skills'&&bySlug[m[2]])openDetail(bySlug[m[2]]);
    if(m[1]==='routes'){const r=routes.find(x=>x.slug===m[2]);if(r)openDetail({name:r.name,category:'Viral Video Workflows',cost:'Free routes first',what:r.what,requires:r.requires,prompt:r.prompt})}
    if(m[1]==='thumbnails'){const x=thumbs.find(t=>t.file.replace(/\.[^.]+$/,'')===m[2]);if(x)openDetail({name:x.name+' Thumbnail',category:'Studio Thumbnail Library',cost:'Free · local',what:x.format+' · hook “'+x.hook+'”',requires:x.requires,prompt:x.prompt})}
  };
  deep();addEventListener('hashchange',deep);
 }catch(e){}
})();
