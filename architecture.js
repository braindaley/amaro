// The existing recipe records, source data, and localStorage keys remain authoritative.
(function(){
 const $=s=>document.querySelector(s), main=$('main'), header=$('.hero'), sidebar=$('.sidebar');
 const views={
  home:{label:'Home',sections:[]},
  styles:{label:'Explore by Style',sections:['styles']},
  library:{label:'Recipes & Formulas',sections:['recipes','discoveries','experiments']},
  catalog:{label:'Historical Recipe Catalog',sections:['catalog']},
  ingredients:{label:'Ingredients & Preparations',sections:['botanicals','discoveries']},
  methods:{label:'Methods',sections:['method']},
  research:{label:'Research & Sources',sections:['conclusions','strucchi','sala','sources']},
  notebook:{label:'My Notebook',sections:['notes','sources']}
 };
 const labels={'Sweet red':'Classic sweet red (Rosso)','Vanilla':'Vanilla (Vanigliato)','Bitter / Americano':'Bitter (Amaro)','Sweet white':'Sweet white (Bianco)','Specialty wine':'Specialty wine base'};
 const originalGuide=renderStyleDirectory;
 const publishedForStyle=s=>publishedStyleIndex.filter(x=>x.style===s);
 const originalForStyle=s=>r.filter(x=>recipeStyles[x.id]===s);
 const adaptationForStyle=s=>discoveries.filter(d=>d.style===s&&d.adaptation&&!d.ids.length);
 const hasFormula=s=>countsForStyle(s).direct>0||publishedForStyle(s).length>0||originalForStyle(s).length>0||adaptationForStyle(s).length>0;
 const finished=historicalCatalog.filter(isFinishedFormula),supporting=historicalCatalog.filter(isSupporting);
 const embedded=finished.filter(x=>recordKind(x)==='Finished formula + extract');
 const tally=document.createElement('p');tally.className='section-intro';tally.textContent=finished.length+' finished historical formula records · '+supporting.length+' supporting records · '+historicalCatalog.filter(x=>recordKind(x)==='Historical discussion (no formula)').length+' discussion record. Source variants remain separate.';$('#catalog').querySelector('.section-intro').after(tally);
 const prepIndex=document.createElement('section');prepIndex.id='preparation-index';prepIndex.className='section';
 const coverageCounts=supporting.reduce((counts,x)=>{const k=componentCoverage(x).label;counts[k]=(counts[k]||0)+1;return counts},{});
 const prepGroups=['Amaro components','Vermouth components','Elixir components','Bitters components','Shared sweetening preparations','Production methods'].filter(g=>supporting.some(x=>prepPurpose(x)===g));
 const prepRow=x=>'<li><button class="text-action" data-open-historical="'+safeHTML(x.id)+'">'+safeHTML(x.title)+'</button> <small>'+safeHTML(x.book)+' · p. '+safeHTML(x.page)+'</small><div class="note-status">'+safeHTML(componentCoverage(x).label)+'</div></li>';
 prepIndex.innerHTML='<h2>Supporting materials library</h2><p>'+supporting.length+' supporting source records, separate from the '+finished.length+' finished historical formulas. Includes concentrated stocks, syrup and production methods; not finished drinks.</p><p>'+embedded.length+' additional finished formulas include their own extraction stage; these stay with the recipe.</p><p>'+Object.entries(coverageCounts).map(([k,v])=>safeHTML(k)+': '+v).join(' · ')+'</p><label>Find a supporting material<input id="prepSearch" type="search" placeholder="Search by name, ingredient, source or use"></label><label>Relationship status<select id="prepStatus"><option value="">All reviewed records</option>'+Object.keys(coverageCounts).map(k=>'<option value="'+safeHTML(k)+'">'+safeHTML(k)+'</option>').join('')+'</select></label><div id="prepResults"></div>';
 $('#botanicals').after(prepIndex);
 views.ingredients.sections.push('preparation-index');
 function renderPrepIndex(){
  const q=$('#prepSearch').value.toLowerCase().trim(),status=$('#prepStatus').value,matches=x=>[x.title,x.english,x.book,prepPurpose(x),...(detailFor(x)?.ingredients||[])].join(' ').toLowerCase().includes(q);
  const grouped=prepGroups.map(group=>{const items=supporting.filter(x=>prepPurpose(x)===group&&matches(x)&&(!status||componentCoverage(x).label===status));return items.length?'<details class="panel" '+(q||status?'open':'')+'><summary><strong>'+safeHTML(group)+'</strong> ('+items.length+')</summary><ul>'+items.map(prepRow).join('')+'</ul></details>':''}).join('');
  const own=status?[]:embedded.filter(matches);
  $('#prepResults').innerHTML=(grouped||'<p>No matching supporting records.</p>')+(own.length?'<details class="panel" '+(q||status?'open':'')+'><summary><strong>Extraction stages inside finished formulas</strong> ('+own.length+')</summary><ul>'+own.map(x=>'<li><button class="text-action" data-open-historical="'+safeHTML(x.id)+'">'+safeHTML(x.title)+'</button> <small>'+safeHTML(x.book)+' · p. '+safeHTML(x.page)+'</small></li>').join('')+'</ul></details>':'');
 }
 $('#prepSearch').addEventListener('input',renderPrepIndex);$('#prepStatus').addEventListener('input',renderPrepIndex);renderPrepIndex();
 const targets=document.createElement('section');targets.id='research-targets';targets.className='section';
 const gaps=guide.filter(g=>['Amaro','Vermouth'].includes(guideFamily(g[0]))&&!hasFormula(g[0]));
 targets.innerHTML='<h2>Style research targets</h2><p>Agreed exploration styles without a verified direct formula in the current collection. These are research targets, independent of the active recipe index.</p><ul>'+gaps.map(g=>'<li><strong>'+safeHTML(labels[g[0]]||g[0])+'</strong>'+(styleGapNotes[g[0]]?' · '+safeHTML(styleGapNotes[g[0]]):'')+(countsForStyle(g[0]).related?' <button type="button" class="text-action" data-browse-style="'+safeHTML(g[0])+'">Review '+countsForStyle(g[0]).related+' related formulas</button>':'')+'</li>').join('')+'</ul>';
 $('#conclusions').after(targets);views.research.sections.push('research-targets');
 const publishedSection=document.createElement('section');
 publishedSection.id='published-formulas';publishedSection.className='section';
 publishedSection.innerHTML='<h2>Published contemporary formulas</h2><p class="section-intro">Independent published recipes, distinguished from historical book formulas and our original recipes. Reference quantities and methods; not tested home adaptations.</p>'+publishedStyleIndex.map(entry=>{
  const f=historicFormulas[entry.key],h=safeHTML;
  return '<article class="panel" id="published-'+h(entry.key)+'"><h3>'+h(f.name)+' · '+h(f.source)+'</h3><p>'+styleLink(entry.style)+'</p><p>'+h(f.note)+'</p><dl class="style-card-profile">'+Object.entries(f.rows).map(([k,v])=>'<div><dt>'+h(k)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl><p>'+h(entry.method)+'</p><p><a href="'+h(f.url)+'" target="_blank" rel="noopener">Read published source</a> · <a href="#'+h(entry.owner)+'">Compare with our recipe</a></p></article>';
 }).join('');
 $('#recipes').after(publishedSection);
 views.library.sections.splice(1,0,'published-formulas');
 renderStyleDirectory=function(){
  const e=$('#styleGuide');
  const groups=['Light and citrus','Herbal','Rich and aromatic','Distinctive bitters'];
  const vermouth=['Sweet red','Cacao and spice','Vanilla','Bitter / Americano','Sweet white','Dry','Extra dry','Rosé','Specialty wine','Vermouth (unspecified)'];
  const button=s=>{
   const h=safeHTML,g=guideEntry(s),p=styleProfiles[s]||styleProfiles.Undetermined;
   const counts=countsForStyle(s),count=counts.direct+counts.related,originals=originalForStyle(s),published=publishedForStyle(s),adaptations=adaptationForStyle(s);
   const recipeLinks=(adaptations.length?'<p><strong>Notebook adaptations ('+adaptations.length+')</strong></p><ul>'+adaptations.map(x=>'<li><a href="#'+h(x.anchor)+'">'+h(x.name)+'</a></li>').join('')+'</ul>':'')+(originals.length?'<p><strong>Our recipes ('+originals.length+')</strong></p><ul>'+originals.map(x=>'<li><a href="#'+h(x.id)+'">'+h(x.name)+'</a></li>').join('')+'</ul>':'')+(published.length?'<p><strong>Published contemporary formulas ('+published.length+')</strong></p><ul>'+published.map(x=>'<li><a href="#published-'+h(x.key)+'">'+h(historicFormulas[x.key].name)+' · '+h(historicFormulas[x.key].source)+'</a></li>').join('')+'</ul>':'');
   return '<article class="style-card" id="style-card-'+guide.findIndex(x=>x[0]===s)+'"><h5>'+h(labels[s]||s)+'</h5><p>'+h(g[2])+'</p><dl class="style-card-profile">'+[['Flavor',p[1]],['Bitterness',p[2]],['Sweetness',p[3]]].map(([n,v])=>'<div><dt>'+h(n)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl>'+(g[3]?'<p class="style-card-examples"><strong>Examples</strong> '+h(g[3])+'</p>':'')+(styleGapNotes[s]?'<p class="note-status">'+h(styleGapNotes[s])+'</p>':'')+recipeLinks+'<p class="note-status">Historical formulas: '+counts.direct+' primary · '+counts.related+' related'+(counts.discussion?' · '+counts.discussion+' separate discussion':'')+'</p>'+(count?'<button type="button" class="style-entry-link" data-browse-style="'+h(s)+'">View '+count+' historical '+(count===1?'entry':'entries')+'</button>':(!originals.length&&!published.length?'<p class="note-status">No formula indexed yet.</p>':''))+'</article>'
  };
  const active=guide.filter(g=>g[0]!=='Undetermined'&&guideFamily(g[0])!=='Preparations'&&hasFormula(g[0]));
  const families=['Amaro','Vermouth',...new Set(active.map(g=>guideFamily(g[0])).filter(f=>!['Amaro','Vermouth'].includes(f)))];
  const familyHTML=fam=>{
   const entries=active.filter(g=>guideFamily(g[0])===fam);
   const groups=[...new Set(entries.map(g=>g[1]))];
   return '<div class="style-family"><h3>'+safeHTML(fam)+'</h3>'+groups.map(group=>'<div class="style-subgroup">'+(group!==fam?'<h4>'+safeHTML(group)+'</h4>':'')+'<div class="style-list">'+entries.filter(g=>g[1]===group).map(g=>button(g[0])).join('')+'</div></div>').join('')+'</div>'
  };
  const mainFamilies=families.filter(f=>['Amaro','Vermouth'].includes(f));
  const relatedFamilies=families.filter(f=>!['Amaro','Vermouth'].includes(f));
  e.innerHTML=mainFamilies.map(familyHTML).join('')+(relatedFamilies.length?'<details class="panel"><summary><strong>Related historical formulas</strong></summary><p>Related drink and medicinal formula traditions retained for research. They are outside the core amaro and vermouth style directory.</p>'+relatedFamilies.map(familyHTML).join('')+'</details>':'')+'<p><a href="#research-targets">Styles awaiting verified recipes</a> · <a href="#preparation-index">Supporting materials and extraction methods</a></p>';
 };
 renderStyleDirectory();
 showStyle=function(style){
  const index=guide.findIndex(g=>g[0]===style), card=document.getElementById('style-card-'+index);
  if(!card){if(guideFamily(style)==='Preparations'){location.hash='preparation-index';return}if(!hasFormula(style)&&['Amaro','Vermouth'].includes(guideFamily(style))){location.hash='research-targets';return}browseStyle(style);return}const container=card.closest('details');if(container)container.open=true;
  location.hash='style-card-'+index;
  requestAnimationFrame(()=>card.scrollIntoView({block:'start'}));
 };
 const home=document.createElement('section');home.id='home';home.className='home-page';home.innerHTML='<h2>Explore the notebook</h2><p>Browse the collection by style, recipe, ingredient, method, or source.</p><div class="home-search"><label for="globalSearch">Search the notebook</label><div><input id="globalSearch" type="search" placeholder="Try gentian, Alpine, vanilla, or Sala"><button id="globalGo" type="button">Search</button></div></div><div id="globalResults" aria-live="polite"></div><div class="home-links"><a href="#view-styles"><strong>Explore by Style</strong><span>Amaro families and vermouth styles</span></a><a href="#view-library"><strong>Recipes & Formulas</strong><span>Original recipes, adaptations and experiments</span></a><a href="#view-catalog"><strong>Historical Recipe Catalog</strong><span>Search historical formulas and sources</span></a><a href="#view-ingredients"><strong>Ingredients & Preparations</strong><span>Botanicals, extracts, tinctures and bases</span></a><a href="#view-methods"><strong>Methods</strong><span>Extraction, blending, filtering and resting</span></a><a href="#view-research"><strong>Research & Sources</strong><span>Findings, authors and source material</span></a><a href="#view-notebook"><strong>My Notebook</strong><span>Favorites, notes and source checklist on this device</span></a></div>';
 header.after(home);
 const intro=document.createElement('div');intro.id='viewIntro';intro.className='view-intro';header.after(intro);
 sidebar.innerHTML='<a class="brand brand-link" href="#view-home">Amaro &amp;<br>Vermouth</a><nav aria-label="Main navigation">'+Object.entries(views).map(([k,v])=>'<a href="#view-'+k+'" data-nav="'+k+'">'+v.label+'</a>').join('')+'</nav>';
 const descriptions={styles:'Explore each style’s characteristics and open related recipes and historical references.',library:'Browse original recipes, published contemporary formulas, historical adaptations and experiments.',catalog:'Search and filter historical recipes, extracts and related preparations by style, ingredient and source.',ingredients:'Find botanicals, extracts, tinctures, base wines and other preparations.',methods:'Explore the processes used to extract, blend, sweeten, filter and rest.',research:'Explore findings, books, authors and historical source material.',notebook:'Your favorites, notes and source-review checklist are saved in this browser.'};
 function subnav(v){const lists={library:[['recipes','Our recipes'],['published-formulas','Published formulas'],['discoveries','Historical adaptations'],['experiments','Experiments']],ingredients:[['botanicals','Botanicals'],['preparation-index','Supporting materials'],['vanilla-tincture','Vanilla tincture'],['vermouth-extract','Botanical extract'],['ordinary-vermouth','Ordinary vermouth'],['simple-syrup','Sugar syrup']],research:[['conclusions','Research findings'],['research-targets','Style research targets'],['strucchi','Strucchi'],['sala','Sala'],['sources','Books and sources']],notebook:[['notes','Research notes'],['sources','Source checklist']]};return (lists[v]||[]).map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')}
 function update(){
  const id=decodeURIComponent(location.hash.slice(1));let view=id.startsWith('view-')?id.slice(5):null;
  if(!views[view]){const target=document.getElementById(id);const section=target?.closest('section');const sid=section?.id;view=({styles:'styles',recipes:'library','published-formulas':'library',discoveries:'library',experiments:'library',catalog:'catalog',botanicals:'ingredients','preparation-index':'ingredients',method:'methods',conclusions:'research','research-targets':'research',strucchi:'research',sala:'research',sources:'research',notes:'notebook'})[sid]||'home';if(['vanilla-tincture','vermouth-extract','ordinary-vermouth','simple-syrup'].includes(id))view='ingredients';}
  const v=views[view];home.hidden=view!=='home';header.hidden=view!=='home';intro.hidden=view==='home';
  intro.innerHTML=view==='home'?'':'<h1>'+v.label+'</h1><p>'+descriptions[view]+'</p><nav class="view-subnav" aria-label="In this section">'+subnav(view)+'</nav>';
  main.querySelectorAll(':scope > section:not(#home)').forEach(s=>{s.hidden=!v.sections.includes(s.id)});
  sidebar.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(id&&!id.startsWith('view-'))requestAnimationFrame(()=>{const target=document.getElementById(id);const parent=target?.closest('details');if(parent)parent.open=true;target?.scrollIntoView()});
 }
 window.addEventListener('hashchange',update);update();
 // Keep the full comparison visible, followed immediately by the original method.
 document.querySelectorAll('#recipeList article.recipe').forEach(article=>{
  const table=article.querySelector('.table-wrap'), method=article.querySelector('.home-method');
  if(table&&method)table.after(method);
 });
 // Reduce filter burden while keeping each original control and its state.
 const controls=$('.catalog-controls');const advanced=document.createElement('details');advanced.className='advanced-filters';advanced.innerHTML='<summary>Advanced filters</summary><div class="advanced-grid"></div>';const grid=advanced.querySelector('div');const family=$('#catalogFamily'),group=$('#catalogGroup'),style=$('#catalogStyle');
 const scope=$('#catalogScope');const primary=[scope,family,group,style].map(x=>x.closest('label'));
 scope.addEventListener('input',()=>{family.value='';group.value='';style.value='';$('#catalogCategory').value='';refreshStyleFilters();catPage=0;drawCatalog()});
 primary.forEach(x=>controls.append(x));
 [...controls.querySelectorAll('label')].filter(x=>!primary.includes(x)&&!['catalogSearch','catalogBook'].includes(x.querySelector('input,select')?.id)).forEach(x=>grid.append(x));
 family.addEventListener('input',()=>{group.value='';style.value='';refreshStyleFilters();catPage=0;drawCatalog()});
 group.addEventListener('input',()=>{style.value='';refreshStyleFilters();catPage=0;drawCatalog()});controls.after(advanced);const clear=document.createElement('button');clear.type='button';clear.className='print';clear.textContent='Clear filters';clear.addEventListener('click',()=>{catEls.forEach(x=>x.value='');scope.value='finished';refreshStyleFilters();catPage=0;drawCatalog()});advanced.after(clear);
 const favoriteLink=document.createElement('button');favoriteLink.className='print';favoriteLink.textContent='View favorite historical records';favoriteLink.onclick=()=>{catEls.forEach(x=>x.value='');refreshStyleFilters();$('#catalogStatus').value='favorites';catPage=0;drawCatalog();location.hash='catalog'};$('#notes').append(favoriteLink);
 document.addEventListener('click',e=>{const a=e.target.closest('[data-view-style]');if(a){e.preventDefault();browseStyle(a.dataset.viewStyle)}});
 function search(){const q=$('#globalSearch').value.trim().toLowerCase(),el=$('#globalResults');if(!q){el.textContent='Enter a name, ingredient, style, method or author.';return}const matches=[];
  r.filter(x=>(x.name+' '+x.flavor+' '+x.rows.flat().join(' ')).toLowerCase().includes(q)).forEach(x=>matches.push({label:x.name,sub:'Our recipe',href:'#'+x.id}));
  publishedStyleIndex.filter(x=>{const f=historicFormulas[x.key];return [x.style,f.name,f.source,f.note,...Object.entries(f.rows).flat(),x.method].join(' ').toLowerCase().includes(q)}).forEach(x=>matches.push({label:historicFormulas[x.key].name,sub:historicFormulas[x.key].source+' · Published formula',href:'#published-'+x.key}));
  guide.filter(x=>hasFormula(x[0])&&guideFamily(x[0])!=='Preparations'&&x.join(' ').toLowerCase().includes(q)).forEach(x=>matches.push({label:labels[x[0]]||x[0],sub:'Style',style:x[0]}));
  historicalCatalog.filter(x=>[x.title,x.english,x.book,x.method,...(detailFor(x)?.ingredients||[])].join(' ').toLowerCase().includes(q)).slice(0,20).forEach(x=>matches.push({label:x.title,sub:x.book+' · '+recordKind(x),id:x.id}));
  document.querySelectorAll('#method h3,#botanicals h3,#conclusions h2,#strucchi h3,#sala h3,#discoveries h3,#sources h3').forEach(x=>{if(x.textContent.toLowerCase().includes(q)){const target=x.closest('[id]');if(target)matches.push({label:x.textContent,sub:'Research or preparation',href:'#'+target.id})}});
  el.innerHTML='<h3>Search results</h3>'+(matches.length?'<ul>'+matches.map(x=>'<li>'+(x.id?'<button class="text-action" data-open-historical="'+safeHTML(x.id)+'">'+safeHTML(x.label)+'</button>':x.style?'<a href="#styles" data-select-style="'+safeHTML(x.style)+'">'+safeHTML(x.label)+'</a>':'<a href="'+safeHTML(x.href)+'">'+safeHTML(x.label)+'</a>')+' <small>'+safeHTML(x.sub)+'</small></li>').join('')+'</ul>':'<p>No matches. Try another term or browse the historical catalog.</p>')+'<p><button type="button" id="catalogSearchAll" class="print">Search all historical records for “'+safeHTML(q)+'”</button></p>';
  $('#catalogSearchAll').onclick=()=>{catEls.forEach(x=>x.value='');refreshStyleFilters();$('#catalogSearch').value=q;catPage=0;drawCatalog();location.hash='catalog'};
 }
 $('#globalGo').addEventListener('click',search);$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter')search()});
})();
