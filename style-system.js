// Canonical taxonomy: guide + styleProfiles define styles; each recipe references one style ID.
// Historical categories distinguish beverage family from a style that hasn't yet been verified.
const explicitHistoricalStyles={
 'c655-208':'Undetermined','c573-16':'Aromatic','c610-116':'Alpine','sala-113-23':'Citrus',
 'sala-127-40':'Aromatic','sala-114-24':'Aromatic',
 'sala-209-46':'Sweet red','sala-211-47':'Vanilla','c576-24':'Felsina','sala-99-4':'Felsina',
 'c668-250':'Vanilla','c668-251':'Vanilla','s9':'Vanilla','c666-244':'Bitter / Americano','s5':'Bitter / Americano',
 'c667-249':'Specialty wine','s8':'Specialty wine','s1':'Undetermined','s2':'Botanical extract','s10':'Botanical extract','s11':'Syrup'
};
const historicalABV={'c610-116':'30% (printed finished strength)','sala-209-46':'15° alcoholometer (printed target)'};
const discoveries=[
 {anchor:'strucchi-vaniglia',name:'Vermouth alla Vaniglia',style:'Vanilla',ids:['c668-250','s9']},
 {anchor:'americano-historical',name:'Vermouth all’amaro o Americano',style:'Bitter / Americano',ids:['c666-244','s5']},
 {anchor:'marsala-historical',name:'Vermouth al Marsala',style:'Specialty wine',ids:['c667-249','s8']},
 {anchor:'vanilla-historical-ii',name:'Vermouth alla vaniglia, formula II',style:'Vanilla',ids:['c668-251']},
 {anchor:'ordinary-vermouth',name:'Ordinary sweet vermouth',style:'Sweet red',ids:[],adaptation:true},
 {anchor:'vermouth-extract',name:'Botanical vermouth extract',style:'Botanical extract',ids:['s2']},
 {anchor:'vanilla-tincture',name:'Bourbon vanilla tincture',style:'Botanical extract',ids:['s10']},
 {anchor:'simple-syrup',name:'Equal-weight sugar syrup',style:'Syrup',ids:['s11']}
];
function guideEntry(style){return guide.find(g=>g[0]===style)||guide.find(g=>g[0]==='Undetermined')}
function guideFamily(style){
 const group=guideEntry(style)[1];
 if(['Light and citrus','Herbal','Rich and aromatic','Distinctive bitters'].includes(group))return 'Amaro';
 return group;
}
function catalogFamily(r,style=styleFor(r)){
 if(style!=='Undetermined') return guideFamily(style);
 if(['Amaro','Elixir','Bitters'].includes(r.category))return 'Spirit-based bitter / liqueur (base not verified)';
 if(['Vermouth','Aromatized wine'].includes(r.category))return 'Wine-based aromatized wine';
 if(['Preparation','Extract'].includes(r.category))return 'Preparations';
 return 'Undetermined';
}
function classification(r){
 const style=styleFor(r),g=guideEntry(style),p=styleProfiles[style]||styleProfiles.Undetermined;const a=classificationAudit[r.id]||{};
 return {recordID:r.id,kind:a.kind,style,group:g[1],family:catalogFamily(r,style),flavor:style==='Undetermined'?'Not yet classified':p[1],bitter:p[2],sweet:p[3],abv:historicalABV[r.id]||'Not documented',basis:a.basis|| (catalogStyleAssignments[r.id] ? 'Provisional editorial match based on documented botanicals, named styles or referenced essences. Compound ingredients and missing quantities can change the match.' : explicitHistoricalStyles[r.id]?'Editorial classification from name or described formula. Flavor, bitterness and sweetness are guide tendencies only.':style==='Undetermined'?'Style not established; sensory data unknown.':'Provisional classification from title/category. Flavor, bitterness and sweetness are guide tendencies only.')};
}
function classifyHome(x){
 const st=recipeStyles[x.id],p=homeProfiles[x.id];
 return {style:st,group:guideEntry(st)[1],family:guideFamily(st),flavor:p.target,bitter:p.bitter,sweet:p.sweet,abv:x.abv,basis:'Proposed home recipe; sensory targets, not tasting results'};
}
function styleLink(style,label){return '<a class="style-link" href="#styles" data-select-style="'+safeHTML(style)+'">'+safeHTML(label||vermouthDisplayLabels[style]||style)+'</a>'}
function profileHTML(p,{ compact=false,link=true }={}){
 const h=safeHTML;
 const record=p.recordID?historicalCatalog.find(r=>r.id===p.recordID):null;
 if(record&&isSupporting(record)){
  const title=styleFor(record);
  if(compact)return '<div class="taxonomy-compact"><strong>'+h(title)+'</strong><div>'+h(prepPurpose(record))+'</div><div class="note-status">'+h(recordKind(record))+'</div></div>';
  return '<dl class="profile-grid taxonomy-profile"><div><dt>Record purpose</dt><dd>'+h(prepPurpose(record))+'</dd></div><div><dt>Preparation type</dt><dd>'+h(title)+'</dd></div></dl><p class="note-status">'+h(p.basis)+'</p>';
 }
 if(compact)return '<div class="taxonomy-compact">'+(link?styleLink(p.style):h(p.style))+'<div>'+h(p.family)+' · '+h(p.group)+'</div><div>Bitterness: '+h(p.bitter)+' · Sweetness: '+h(p.sweet)+'</div><div>Flavor: '+h(p.flavor)+'</div><div>Alcohol: '+h(p.abv)+'</div>'+(p.kind?'<div class="note-status">'+h(p.kind)+'</div>':'')+'</div>';
 const fields=[['Beverage family',p.family],['Style group',p.group],['Style',p.style],['Flavor',p.flavor],['Bitterness',p.bitter],['Sweetness',p.sweet],['Alcohol',p.abv]];
 return '<dl class="profile-grid taxonomy-profile">'+fields.map(([k,v])=>'<div><dt>'+h(k)+'</dt><dd>'+(k==='Style'&&link?styleLink(v):h(v))+'</dd></div>').join('')+'</dl><p class="note-status">'+h(p.basis||'Style tendencies, not laboratory or tasting results.')+'</p>'+(p.kind?'<p class="note-status">'+h(p.kind)+'</p>':'')+(p.recordID?relatedMatchesHTML(historicalCatalog.find(r=>r.id===p.recordID)):'');
}
function renderStyleDirectory(){
 const h=safeHTML, el=document.getElementById('styleGuide');
 const families=[...new Set(guide.map(([s])=>guideFamily(s)))];
 el.innerHTML=families.map(fam=>'<div class="taxonomy-family"><h3>'+h(fam)+'</h3>'+[...new Set(guide.filter(([s])=>guideFamily(s)===fam).map(g=>g[1]))].map(group=>'<div class="taxonomy-group"><h4>'+h(group)+'</h4><div class="style-buttons">'+guide.filter(([s,g])=>g===group&&guideFamily(s)===fam).map(([s])=>{const own=r.filter(x=>recipeStyles[x.id]===s).length, hist=historicalCatalog.filter(x=>styleFor(x)===s).length;return '<button type="button" data-select-style="'+h(s)+'" aria-pressed="false"><strong>'+h(s)+'</strong><small>'+own+' original · '+hist+' historical</small></button>'}).join('')+'</div></div>').join('')+'</div>').join('');
}
function setSelectOptions(id,values){const e=document.getElementById(id);for(const v of values){const o=document.createElement('option');o.value=v.toLowerCase();o.textContent=id==='catalogStyle'?(vermouthDisplayLabels[v]||v):v;e.append(o)}}
function addTaxonomyFilters(){

 refreshStyleFilters();
 for(const [id,field] of [['catalogBitterness','bitter'],['catalogSweetness','sweet']])setSelectOptions(id,[...new Set(historicalCatalog.map(x=>classification(x)[field]))].sort());
}
function refreshStyleFilters(){
 const family=document.getElementById('catalogFamily'), group=document.getElementById('catalogGroup'), style=document.getElementById('catalogStyle');
 const f=family.value,g=group.value,st=style.value,scope=document.getElementById('catalogScope').value,entries=activeCatalogStyles(scope);
 const category=document.getElementById('catalogCategory'),cat=category.value,cats=[...new Set(historicalCatalog.filter(r=>catalogScopeMatches(r,scope)).map(r=>r.category))];
 category.options.length=1;setSelectOptions('catalogCategory',cats);category.value=cats.some(x=>x.toLowerCase()===cat)?cat:'';
 const families=[...new Set(entries.map(x=>guideFamily(x[0])))];family.options.length=1;setSelectOptions('catalogFamily',families);family.value=families.some(x=>x.toLowerCase()===f)?f:'';
 const groups=[...new Set(entries.filter(x=>(!family.value||guideFamily(x[0]).toLowerCase()===family.value)).map(x=>x[1]))];
 group.options.length=1;setSelectOptions('catalogGroup',groups);group.value=groups.some(x=>x.toLowerCase()===g)?g:'';
 const styles=entries.filter(x=>(!family.value||guideFamily(x[0]).toLowerCase()===family.value)&&(!group.value||x[1].toLowerCase()===group.value)).map(x=>x[0]);
 style.options.length=1;setSelectOptions('catalogStyle',styles);style.value=styles.some(x=>x.toLowerCase()===st)?st:'';
}
function showStyle(style,{scroll=false}={}){
 const g=guideEntry(style),s=g[0],p=styleProfiles[s]||styleProfiles.Undetermined,h=safeHTML;
 const originals=r.filter(x=>recipeStyles[x.id]===s);
 const hist=historicalCatalog.filter(x=>styleFor(x)===s);
 const featured=discoveries.filter(d=>d.style===s);
 const examples=hist.filter(x=>isStandout(x)).slice(0,8);
 const linkList=items=>items.length?'<ul>'+items.map(([id,name])=>'<li><a href="#'+h(id)+'">'+h(name)+'</a></li>').join('')+'</ul>':'<p class="note-status">None yet.</p>';
 document.getElementById('styleDetail').innerHTML='<div class="style-detail-head"><div><h3>'+h(s)+'</h3><p>'+h(g[2])+'</p></div><button class="print" type="button" data-browse-style="'+h(s)+'">Browse '+hist.length+' historical entries</button></div>'+profileHTML({style:s,group:g[1],family:guideFamily(s),flavor:p[1],bitter:p[2],sweet:p[3],abv:p[4],basis:'General style characteristics; individual recipes may differ.'},{link:false})+(g[3]?'<p><strong>Examples:</strong> '+h(g[3])+'</p>':'')+'<div class="style-results"><div><h4>Our original recipes</h4>'+linkList(originals.map(x=>[x.id,x.name]))+'</div><div><h4>Discoveries and preparations</h4>'+linkList(featured.map(x=>[x.anchor,x.name]))+'</div><div><h4>Standout historical formulas</h4>'+(examples.length?'<ul>'+examples.map(x=>'<li><button class="text-action" data-open-historical="'+h(x.id)+'">'+h(x.title)+'</button> <span class="note-status">'+h(x.book)+'</span></li>').join('')+'</ul>':'<p class="note-status">None selected yet.</p>')+'</div></div>';
 document.querySelectorAll('#styleGuide [data-select-style]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.selectStyle===s)));
 if(scroll)document.getElementById('styleDetail').scrollIntoView({block:'nearest'});
}
function browseStyle(s){
 catEls.forEach(e=>e.value='');document.getElementById('catalogScope').value=guideFamily(s)==='Preparations'?'support':'finished';refreshStyleFilters();document.getElementById('catalogFamily').value=guideFamily(s).toLowerCase();refreshStyleFilters();document.getElementById('catalogGroup').value=guideEntry(s)[1].toLowerCase();refreshStyleFilters();document.getElementById('catalogStyle').value=s.toLowerCase();catPage=0;drawCatalog();location.hash='catalog';
}
function markDiscoveries(){
 for(const d of discoveries){const el=document.getElementById(d.anchor);if(!el)continue;const box=document.createElement('div');box.className='discovery-taxonomy';box.innerHTML=styleLink(d.style)+' <span>'+safeHTML(guideFamily(d.style))+' · '+safeHTML(guideEntry(d.style)[1])+'</span>';const heading=el.querySelector('.recipe-header')||el.querySelector('h3');if(heading)heading.after(box)}
}
// Delegated click handlers also operate on dynamically rendered catalog pages and recipe readers.
function wireStyleSystem(){
 document.addEventListener('click',e=>{
  const pick=e.target.closest('[data-select-style]');if(pick){e.preventDefault();const reader=document.getElementById('recipeReader');if(reader.open)reader.close();showStyle(pick.dataset.selectStyle);return}
  const browse=e.target.closest('[data-browse-style]');if(browse){browseStyle(browse.dataset.browseStyle);return}
  const open=e.target.closest('[data-open-historical]');if(open)openRecipe(open.dataset.openHistorical)
 });
}
