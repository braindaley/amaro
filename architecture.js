// The existing recipe records, source data, and localStorage keys remain authoritative.
(function(){
 const $=s=>document.querySelector(s), main=$('main'), header=$('.hero'), sidebar=$('.sidebar');
 const views={
  home:{label:'Home',sections:[]},
  styles:{label:'Explore Styles',sections:['styles']},
  library:{label:'Our Recipes',sections:['recipes','discoveries']},
  catalog:{label:'Historical Catalog',sections:['catalog']},
  ingredients:{label:'Ingredients & Methods',sections:['botanicals','standalone-preparations','method']},
  research:{label:'Research & Notes',sections:['conclusions','strucchi','sala','rossi-review','sources','notes']}
 };
 const labels={...vermouthDisplayLabels};
 const originalGuide=renderStyleDirectory;
 const publishedForStyle=s=>publishedStyleIndex.filter(x=>x.style===s);
 const originalForStyle=s=>r.filter(x=>recipeStyles[x.id]===s);
 const adaptationForStyle=s=>discoveries.filter(d=>d.style===s&&['strucchi-vaniglia','vanilla-historical-ii','americano-historical','marsala-historical'].includes(d.anchor));
 const hasFormula=s=>countsForStyle(s).direct>0||publishedForStyle(s).length>0||originalForStyle(s).length>0||adaptationForStyle(s).length>0;
 const finished=historicalCatalog.filter(isFinishedFormula),supporting=historicalCatalog.filter(isSupporting);
 const embedded=finished.filter(x=>recordKind(x)==='Finished formula + extract');
 // Give standalone preparations a single home, shared by all recipes.
 const preparations=document.createElement('section');
 preparations.id='standalone-preparations';preparations.className='section';
 preparations.innerHTML='<h2>Standalone preparations</h2><p class="section-intro">Stocks, tinctures and bases used in the recipes.</p>';
 const prepColumns=$('#discoveries .cols');if(prepColumns)preparations.append(prepColumns);
 $('#botanicals').after(preparations);
 const checklist=[...$('#discoveries').children].find(el=>el.querySelector('h3')?.textContent==='Preparation checklist for discoveries');
 checklist?.remove();
 $('#discoveries h2').textContent='Experimental Recipes';
 $('#discoveries .section-intro').textContent='Additional 375 ml trials based on historical formulas. These are separate from our baseline recipes.';
 const homeVariations=new Map();
 for(const item of [...$('#experimentList').children]){
  if(item.tagName!=='ARTICLE')continue;
  const name=item.querySelector('h3')?.textContent;
  const original=r.find(x=>x.name===name);if(!original)continue;
  const details=document.createElement('details');details.className='recipe-variations';
  details.innerHTML='<summary>View proposed ingredient changes</summary>';
  const changes=original.rows.filter(row=>row.length>2);
  if(changes.length){
   const table=document.createElement('div');table.className='table-wrap';table.innerHTML='<table><thead><tr><th>Ingredient</th><th>Baseline</th><th>Proposed change</th></tr></thead><tbody>'+changes.map(([name,base,value])=>'<tr><td>'+safeHTML(name)+'</td><td>'+safeHTML(base)+'</td><td>'+safeHTML(value)+'</td></tr>').join('')+'</tbody></table>';
   details.append(table);
  }
  [...item.children].slice(2).filter(child=>!child.textContent.startsWith('Earlier Castoldi-inspired ideas')).forEach(child=>details.append(child));
  homeVariations.set(original.id,details);
 }
 $('#experiments').remove();
 setupHomeRecipeListing();
 // General methods stay here. Individual batch instructions live with the recipes.
 const method=$('#method');
 for(const panel of [...method.querySelectorAll('.panel')]){
  if(['Original method','Castoldi-inspired approach'].includes(panel.querySelector('h3')?.textContent))panel.remove();
 }
 method.querySelector('.section-intro').textContent='Shared extraction, blending and finishing techniques. Batch instructions and variations are in Our Recipes.';
 const prepIndex=document.createElement('section');prepIndex.id='preparation-index';prepIndex.className='section';
 const coverageCounts=supporting.reduce((counts,x)=>{const k=componentCoverage(x).label;counts[k]=(counts[k]||0)+1;return counts},{});
 const prepGroups=['Amaro components','Vermouth components','Elixir components','Bitters components','Shared sweetening preparations','Aromatized wine components','Production methods'].filter(g=>supporting.some(x=>prepPurpose(x)===g));
 const prepRow=x=>'<li><button class="text-action" data-open-historical="'+safeHTML(x.id)+'">'+safeHTML(x.title)+'</button> <small>'+safeHTML(x.book)+' · p. '+safeHTML(x.page)+'</small><div class="note-status">'+safeHTML(componentCoverage(x).label)+'</div></li>';
 prepIndex.innerHTML='<h2>Supporting materials library</h2><p>Historical botanical extracts, tinctures, syrups and production methods.</p><label>Find a supporting material<input id="prepSearch" type="search" placeholder="Search by name, ingredient, source or use"></label><label>Use in recipes<select id="prepStatus"><option value="">All preparations</option>'+Object.keys(coverageCounts).map(k=>'<option value="'+safeHTML(k)+'">'+safeHTML(k)+'</option>').join('')+'</select></label><div id="prepResults"></div>';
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
 targets.innerHTML='<h2>Styles without direct formulas</h2><p>Styles for which the catalog has no direct historical formula.</p><ul>'+gaps.map(g=>'<li><strong>'+safeHTML(labels[g[0]]||g[0])+'</strong>'+(styleGapNotes[g[0]]?' · '+safeHTML(styleGapNotes[g[0]]):'')+(countsForStyle(g[0]).related?' <button type="button" class="text-action" data-browse-style="'+safeHTML(g[0])+'">Review '+countsForStyle(g[0]).related+' related formulas</button>':'')+'</li>').join('')+'</ul>';
 $('#conclusions').after(targets);views.research.sections.push('research-targets');
 if(publishedStyleIndex.length){
  const publishedSection=document.createElement('section');
  publishedSection.id='published-formulas';publishedSection.className='section';
  publishedSection.innerHTML='<h2>Published contemporary formulas</h2><p class="section-intro">Independent published recipes, distinguished from historical book formulas and our original recipes. Reference quantities and methods; not tested home adaptations.</p>'+publishedStyleIndex.map(entry=>{
   const f=historicFormulas[entry.key],h=safeHTML;
   return '<article class="panel" id="published-'+h(entry.key)+'"><h3>'+h(f.name)+' · '+h(f.source)+'</h3><p>'+styleLink(entry.style)+'</p><p>'+h(f.note)+'</p><dl class="style-card-profile">'+Object.entries(f.rows).map(([k,v])=>'<div><dt>'+h(k)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl><p>'+h(entry.method)+'</p><p><a href="'+h(f.url)+'" target="_blank" rel="noopener">Read published source</a> · <a href="#'+h(entry.owner)+'">Compare with our recipe</a></p></article>';
  }).join('');
  $('#recipes').after(publishedSection);
  views.library.sections.splice(1,0,'published-formulas');
 }
 renderStyleDirectory=function(){
  const e=$('#styleGuide');
  const groups=['Light and citrus','Herbal','Rich and aromatic','Distinctive bitters'];
  const vermouth=['Sweet red','Cacao and spice','Vanilla','Bitter / Americano','Sweet white','Dry','Extra dry','Rosé','Specialty wine','Vermouth (unspecified)'];
  const button=s=>{
   const h=safeHTML,g=guideEntry(s),p=styleProfiles[s]||styleProfiles.Undetermined;
   const counts=countsForStyle(s),count=counts.direct,originals=originalForStyle(s),published=publishedForStyle(s),adaptations=adaptationForStyle(s);
   const ownCount=originals.length+adaptations.length;
   const actions='<div class="style-card-actions"><button type="button" class="print" data-own-style="'+h(s)+'"'+(!ownCount&&!published.length?' disabled':'')+'>Our recipes ('+ownCount+')</button><button type="button" class="print" data-browse-style="'+h(s)+'"'+(!count?' disabled':'')+'>Historical entries ('+count+')</button></div>';
   return '<article class="style-card" id="style-card-'+guide.findIndex(x=>x[0]===s)+'"><h4>'+h(vermouthCardByKey[s]?.[2]||labels[s]||s)+'</h4><p>'+h(g[2])+'</p>'+(referenceFieldsHTML(s)||('<dl class="style-card-profile">'+[['Flavor',p[1]],['Bitterness',p[2]],['Sweetness',p[3]],['Alcohol',p[4]]].map(([n,v])=>'<div><dt>'+h(n)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl>'+(g[3]?'<p class="style-card-examples"><strong>Examples</strong> '+h(g[3])+'</p>':'')))+(styleGapNotes[s]?'<p class="note-status">'+h(styleGapNotes[s])+'</p>':'')+actions+'</article>'
  };
  const active=guide.filter(g=>g[0]!=='Undetermined'&&guideFamily(g[0])!=='Preparations'&&(hasFormula(g[0])||vermouthCardByKey[g[0]]));
  const families=['Amaro','Vermouth',...new Set(active.map(g=>guideFamily(g[0])).filter(f=>!['Amaro','Vermouth'].includes(f)))];
  const familyHTML=fam=>{
   if(fam==='Vermouth'){
    const groups=[...new Set(vermouthCards.map(c=>c[3]))];
    return '<div class="style-family"><h2>Vermouth</h2>'+groups.map(group=>'<div class="style-subgroup"><h3>'+safeHTML(group)+'</h3><div class="style-list">'+vermouthCards.filter(c=>c[3]===group).map(c=>button(c[0])).join('')+(group==='Specialty / Riserva'?'<article class="style-card"><h4>Adjacent vini aromatizzati</h4><p>Related aromatized wines, kept outside the vermouth substyles.</p><dl class="style-card-profile"><div><dt>Examples</dt><dd>Cocchi Barolo Chinato, Cappellano Barolo Chinato, Cocchi Americano Bianco and Rosa</dd></div><div><dt>Color</dt><dd>Brick red to garnet, or pale straw to pink</dd></div><div><dt>Alcohol by volume</dt><dd>Approximately 16–17%</dd></div><div><dt>Sweetness</dt><dd>Approximately 130–180 g/L</dd></div></dl><button type="button" class="print" data-browse-style="Chinato">Chinato historical entries</button></article>':'')+'</div>'+(group==='Specialty / Riserva'?'<p><button type="button" class="text-action" data-browse-style="Specialty wine">Historical wine-base variants</button></p>':'')+'</div>').join('')+'</div>';
   }
   const entries=active.filter(g=>guideFamily(g[0])===fam);
   const groups=[...new Set(entries.map(g=>g[1]))];
   return '<div class="style-family"><h2>'+safeHTML(fam)+'</h2>'+groups.map(group=>'<div class="style-subgroup">'+(group!==fam?'<h3>'+safeHTML(group)+'</h3>':'')+'<div class="style-list">'+entries.filter(g=>g[1]===group).map(g=>button(g[0])).join('')+'</div></div>').join('')+'</div>'
  };
  const mainFamilies=families.filter(f=>['Amaro','Vermouth'].includes(f));
  const relatedFamilies=families.filter(f=>!['Amaro','Vermouth'].includes(f));
  e.innerHTML=mainFamilies.map(familyHTML).join('')+(relatedFamilies.length?'<details class="panel"><summary><strong>Related historical formulas</strong></summary><p>Related drink and medicinal formula traditions retained for research. They are outside the core amaro and vermouth style directory.</p>'+relatedFamilies.map(familyHTML).join('')+'</details>':'')+'<p><a href="#research-targets">Styles without direct formulas</a> · <a href="#preparation-index">Supporting materials and extraction methods</a></p>';
 };
 const recipeDialog=document.createElement('dialog');
 recipeDialog.className='style-recipe-dialog';
 recipeDialog.setAttribute('aria-labelledby','styleRecipeTitle');
 document.body.append(recipeDialog);
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-own-style]');if(!button)return;
  const style=button.dataset.ownStyle,h=safeHTML;
  const originals=originalForStyle(style),adaptations=adaptationForStyle(style),published=publishedForStyle(style);
  const links=[...originals.map(x=>[x.id,x.name]),...adaptations.map(x=>[x.anchor,x.name])];
  recipeDialog.innerHTML='<div class="dialog-heading"><h2 id="styleRecipeTitle">'+h(labels[style]||style)+' recipes</h2><button type="button" class="print" data-close-style-dialog>Close</button></div>'+(links.length?'<h3>Our recipes</h3><ul>'+links.map(([id,name])=>'<li><a href="'+h(homeRecipeHref(id))+'">'+h(name)+'</a></li>').join('')+'</ul>':'<p>No original recipes for this style yet.</p>')+(published.length?'<h3>Published comparisons</h3><ul>'+published.map(x=>'<li><a href="#published-'+h(x.key)+'">'+h(historicFormulas[x.key].name)+'</a></li>').join('')+'</ul>':'');
  recipeDialog.showModal();
 });
 recipeDialog.addEventListener('click',event=>{
  if(event.target.closest('[data-close-style-dialog], a'))recipeDialog.close();
 });
 renderStyleDirectory();
 showStyle=function(style){
  if(style==='Cacao and spice')style='Sweet red';
  const index=guide.findIndex(g=>g[0]===style), card=document.getElementById('style-card-'+index);
  if(!card){if(guideFamily(style)==='Preparations'){location.hash='preparation-index';return}if(!hasFormula(style)&&['Amaro','Vermouth'].includes(guideFamily(style))){location.hash='research-targets';return}browseStyle(style);return}const container=card.closest('details');if(container)container.open=true;
  location.hash='style-card-'+index;
  requestAnimationFrame(()=>card.scrollIntoView({block:'start'}));
 };
 const home=document.createElement('section');home.id='home';home.className='home-page';home.innerHTML='<h2>Explore the notebook</h2><div class="home-search"><label for="globalSearch">Search the notebook</label><div><input id="globalSearch" type="search" placeholder="Try gentian, Alpine, vanilla, or Sala"><button id="globalGo" type="button">Search</button></div></div><div id="globalResults" aria-live="polite"></div><div class="home-links">'+Object.entries(views).filter(([key])=>key!=='home').map(([key,v])=>'<a href="#view-'+key+'"><strong>'+safeHTML(v.label)+'</strong></a>').join('')+'</div>';
 header.after(home);
 const intro=document.createElement('div');intro.id='viewIntro';intro.className='view-intro';header.after(intro);
 sidebar.innerHTML='<a class="brand brand-link" href="#view-home">Amaro &amp;<br>Vermouth</a><nav aria-label="Main navigation">'+Object.entries(views).filter(([k])=>k!=='home').map(([k,v])=>'<a href="#view-'+k+'" data-nav="'+k+'">'+v.label+'</a>').join('')+'</nav>';
 const descriptions={styles:'Explore style characteristics and open related recipes.',library:'',catalog:'',ingredients:'Botanicals, preparations and shared production techniques.',research:'Historical findings, books, sources and personal notes.'};
 function subnav(v){const lists={library:[['recipe-amaro','Amaro'],['recipe-vermouth','Vermouth'],['discoveries','Experimental Recipes']],ingredients:[['botanicals','Botanicals'],['standalone-preparations','Preparations'],['preparation-index','Historical materials'],['method','Methods']],research:[['conclusions','Findings'],['research-targets','Styles without formulas'],['sources','Books and sources'],['related-archive','Related records'],['notes','Notes and favorites']]};return (lists[v]||[]).map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')}
 const historicalPage=document.createElement('section');historicalPage.id='historical-record';historicalPage.className='section historical-page';main.append(historicalPage);views.historical={label:'Historical recipe',sections:['historical-record']};
 const recipePage=document.createElement('section');recipePage.id='recipe-detail';recipePage.className='section home-recipe-page';main.append(recipePage);views.recipe={label:'Recipe',sections:['recipe-detail']};
 const notebookTitle=document.title;
  function update(){
  const id=decodeURIComponent(location.hash.slice(1));let view=id.startsWith('view-')?id.slice(5):null;
  if(view==='methods'||view==='notebook'){location.replace(view==='methods'?'#method':'#notes');return}
  if(id==='experiments'){location.replace('#discoveries');return}
  if(homeRecipeById.has(id)){location.replace(homeRecipeHref(id));return}
  if(id.startsWith('historical/')){view='historical';renderHistoricalPage(id.slice(11),historicalPage)}else clearRecipeJsonLd();
  const recipeID=id.startsWith('recipe/')?id.slice(7):null;
  if(recipeID!==null){view='recipe';renderHomeRecipePage(recipeID,recipePage,homeVariations)}
  if(!views[view]){
   const target=document.getElementById(id),section=target?.closest('section');
   view=Object.keys(views).find(k=>views[k].sections.includes(section?.id))||'home';
  }
  setHomeRecipeJsonLd(view,recipeID);
  document.title=view==='recipe'&&homeRecipeById.has(recipeID)?homeRecipeById.get(recipeID).name+' | '+notebookTitle:notebookTitle;
  const v=views[view];home.hidden=view!=='home';header.hidden=view!=='home';intro.hidden=['home','historical','recipe'].includes(view);
  intro.innerHTML=view==='home'?'':'<h1>'+v.label+'</h1>'+(descriptions[view]?'<p>'+descriptions[view]+'</p>':'')+(subnav(view)?'<nav class="view-subnav" aria-label="In this section">'+subnav(view)+'</nav>':'');
  main.querySelectorAll(':scope > section:not(#home)').forEach(s=>{s.hidden=!v.sections.includes(s.id)});

  sidebar.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===view||(view==='historical'&&a.dataset.nav==='catalog')||(view==='recipe'&&a.dataset.nav==='library'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(view==='historical'||view==='recipe')window.scrollTo(0,0);
  if(id&&!id.startsWith('view-')&&!['historical','recipe'].includes(view))requestAnimationFrame(()=>{const target=document.getElementById(id);const parent=target?.closest('details');if(parent)parent.open=true;target?.scrollIntoView()});
 }
 window.addEventListener('hashchange',update);update();
 // Replace the former multi-purpose catalog with a focused finished-formula index.
 setupCatalog();views.research.sections.push('related-archive');update();
 const favoriteLink=document.createElement('button');favoriteLink.className='print';favoriteLink.textContent='View favorite historical records';favoriteLink.onclick=()=>{catEls.forEach(x=>x.value='');refreshStyleFilters();$('#catalogStatus').value='Favorites';catPage=0;drawCatalog();location.hash='catalog'};$('#notes').append(favoriteLink);
 document.addEventListener('click',e=>{const a=e.target.closest('[data-view-style]');if(a){e.preventDefault();browseStyle(a.dataset.viewStyle)}});
 function search(){const q=$('#globalSearch').value.trim().toLowerCase(),el=$('#globalResults');if(!q){el.textContent='Enter a name, ingredient, style, method or author.';return}const matches=[];
  allHomeModels.filter(m=>[m.name,m.description,m.style,...m.stages.flatMap(s=>s.ingredients.map(ingredientText))].join(' ').toLowerCase().includes(q)).forEach(m=>matches.push({label:m.name,sub:m.status.includes('Experimental')?'Experimental recipe':'Our recipe',href:homeRecipeHref(m.id)}));
  publishedStyleIndex.filter(x=>{const f=historicFormulas[x.key];return [x.style,f.name,f.source,f.note,...Object.entries(f.rows).flat(),x.method].join(' ').toLowerCase().includes(q)}).forEach(x=>matches.push({label:historicFormulas[x.key].name,sub:historicFormulas[x.key].source+' · Published formula',href:'#published-'+x.key}));
  guide.filter(x=>hasFormula(x[0])&&guideFamily(x[0])!=='Preparations'&&x.join(' ').toLowerCase().includes(q)).forEach(x=>matches.push({label:labels[x[0]]||x[0],sub:'Style',style:x[0]}));
  historicalCatalog.filter(x=>[x.title,x.english,x.book,x.method,...(detailFor(x)?.ingredients||[])].join(' ').toLowerCase().includes(q)).slice(0,20).forEach(x=>matches.push({label:x.title,sub:x.book+' · '+recordKind(x),id:x.id}));
  document.querySelectorAll('#method h3,#botanicals h3,#conclusions h2,#strucchi h3,#sala h3,#standalone-preparations h3,#sources h3').forEach(x=>{if(x.textContent.toLowerCase().includes(q)){const target=x.closest('[id]');if(target)matches.push({label:x.textContent,sub:'Research or preparation',href:'#'+target.id})}});
  el.innerHTML='<h3>Search results</h3>'+(matches.length?'<ul>'+matches.map(x=>'<li>'+(x.id?'<button class="text-action" data-open-historical="'+safeHTML(x.id)+'">'+safeHTML(x.label)+'</button>':x.style?'<a href="#styles" data-select-style="'+safeHTML(x.style)+'">'+safeHTML(x.label)+'</a>':'<a href="'+safeHTML(x.href)+'">'+safeHTML(x.label)+'</a>')+' <small>'+safeHTML(x.sub)+'</small></li>').join('')+'</ul>':'<p>No matches. Try another term or browse the historical catalog.</p>')+'<p><button type="button" id="catalogSearchAll" class="print">Search all historical records for “'+safeHTML(q)+'”</button></p>';
  $('#catalogSearchAll').onclick=()=>{catEls.forEach(x=>x.value='');refreshStyleFilters();$('#catalogSearch').value=q;catPage=0;drawCatalog();location.hash='catalog'};
 }
 $('#globalGo').addEventListener('click',search);$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter')search()});
})();
