(async()=>{
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='Copied ✓'}catch{b.textContent='Copy failed'}setTimeout(()=>b.textContent=b.dataset.label,1600)};
 try{
  const r=await fetch('./thumbnails/studio/manifest.json'); const items=await r.json();
  const g=document.getElementById('studio-thumb-grid'); const c=document.getElementById('studio-thumb-count');
  if(c)c.textContent=items.length+' new studio thumbnails · plus 133 style covers above';
  g.innerHTML=items.map((x,i)=>`<article class="thumb-card ${x.format==='16:9'?'wide':''}"><img loading="lazy" src="./thumbnails/studio/${esc(x.file)}" alt="${esc(x.name)} thumbnail"><div class="thumb-body"><b>${esc(x.name)}</b><span>${esc(x.format)} · “${esc(x.hook)}”</span><br><button class="copy-btn" data-i="${i}">Copy recipe</button></div></article>`).join('');
  g.querySelectorAll('.copy-btn').forEach(b=>{b.dataset.label=b.textContent;b.onclick=()=>copy(items[+b.dataset.i].recipe,b)});
 }catch(e){}
 try{
  const r=await fetch('./skills-data.json'); const skills=await r.json();
  const grid=document.getElementById('skill-grid'),tools=document.getElementById('skill-tools'),count=document.getElementById('skill-count');
  const cats=['All',...new Set(skills.map(s=>s.category))]; let cat='All',q='';
  tools.innerHTML=`<input id="skill-q" type="search" placeholder="Search skills — thumbnail, captions, documentary, song…">`+cats.map(c=>`<button class="chip ${c==='All'?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const render=()=>{
   const list=skills.filter(s=>(cat==='All'||s.category===cat)&&(!q||(s.name+s.category+s.what).toLowerCase().includes(q)));
   count.textContent=list.length+' skills shown · free routes first';
   grid.innerHTML=list.map(s=>`<article class="skill-card"><span class="tag">${esc(s.category)}</span><span class="tag ${/paid|key/i.test(s.cost)?'cost-paid':'cost-free'}">${esc(s.cost)}</span><h3>${esc(s.name)}</h3><p>${esc(s.what)}</p><button class="copy-btn" data-i="${skills.indexOf(s)}">Copy starter prompt</button></article>`).join('')||'<p>No skills match.</p>';
   grid.querySelectorAll('.copy-btn').forEach(b=>{b.dataset.label=b.textContent;b.onclick=()=>copy(skills[+b.dataset.i].prompt,b)});
  };
  tools.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;tools.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));render()});
  tools.querySelector('#skill-q').oninput=e=>{q=e.target.value.toLowerCase();render()};
  render();
 }catch(e){}
})();
