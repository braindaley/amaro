// A finished-drink index, separate from the source archive and supporting materials.
const coreCatalogRecord=r=>isFinishedFormula(r)&&['Amaro','Vermouth'].includes(r.category);
const catalogCore=historicalCatalog.filter(coreCatalogRecord);
const catalogRelated=historicalCatalog.filter(r=>!coreCatalogRecord(r)&&!isSupporting(r));
// Strucchi's ordinary vermouth example is useful as a named base reference.
// The book does not identify the exact base formula used for these variants.
for(const id of ['s3','s4','s5','s6','s7','s9'])componentLink(id,'s1','The specialty formula calls for ordinary vermouth. Strucchi’s worked ordinary-vermouth example is a related base reference, not an established exact recipe or required substitution.','Named base reference');
const coreIds=new Set(catalogCore.map(r=>r.id));
const coreRelationships=componentLinks.filter(l=>coreIds.has(l.parent));
const coreReferencedIds=new Set(coreRelationships.map(l=>l.stock));
const coreReferencedPreparations=[...coreReferencedIds].filter(id=>isSupporting(historicalCatalog.find(r=>r.id===id))).length;
const catalogCriteria={
 'Aperitivo':'Named aperitif tradition or a clearly documented bright bitter intended for aperitif use.',
 'Citrus':'Citrus peel is defining rather than a minor accent.',
 'Génépy':'Génépy or a specifically identified related alpine Artemisia is defining.',
 'Alpine':'Named alpine tradition or a documented mountain-herbal character.',
 'Fernet':'Named Fernet tradition or strongly characteristic medicinal bitter formulation.',
 'Kräuterlikör':'Mixed herbs and bitter roots dominate; a general style comparison does not establish German origin.',
 'Sweet':'Substantial documented sweetening and a rounded botanical profile.',
 'Aromatic':'Warm spices or other aromatic botanicals are central to the balance.',
 'Cola':'Combined dark caramel, citrus and warm-spice character; optional licorice or vanilla accents.',
 'Felsina':'Named historical Felsina tradition or a strongly supported formula.',
 'Carciofo':'Artichoke is a defining botanical; ordinary thistle alone is insufficient.',
 'China':'Cinchona is a defining bitter in a spirit-based drink.',
 'Rabarbaro':'Rhubarb root is a defining bitter.',
 'Tartufo':'Truffle is a defining flavoring ingredient.',
 'Sweet red':'Sweet vermouth with evidence of dark finished color and traditional aromatic character.',
 'Vanilla':'Vanilla is a defining aromatic addition.',
 'Bitter / Americano':'A pronounced bitter character or a named bitter/cinchona addition.',
 'Sweet white':'Evidence of a pale, sweet profile; white base wine alone is insufficient.',
 'Ambrato':'Documented golden or amber character, with aging or oxidation only where stated.',
 'Rosé':'Documented pink finished vermouth.',
 'Dry':'Documented dry finished profile; our comparison range is below 50 g/L sugar.',
 'Extra dry':'Documented very dry finished profile; our comparison range is below 30 g/L sugar.',
 'Barrel-aged':'Explicit barrel maturation.',
 'Contemporary infusions':'A distinctive additional infusion defines the finished drink.'
};
// Review the assignments where a white wine base was the only evidence.
// Preserve earlier closest comparisons as editorial history, rather than inventing a style.
const evidencePendingWhite=new Set(['c655-208','c657-211','c657-212','c658-213','c658-214','c658-215','c658-216','c658-218','c658-219','c658-220','c658-221','c658-223','c658-224','c658-225','c658-226','c658-227','c658-228','c660-229','c662-232','s1','sala-207-45','sala-214-50','sala-217-53','sala-219-56','g138-vermouth','g139-vermouth','g140-torino','g321-torino','v577-vermouth']);
for(const id of evidencePendingWhite){
 const a=classificationAudit[id];if(!a)continue;
 a.closestStyle=a.style;a.previousBasis=a.basis;a.style='Undetermined';
 a.basis='Finished color and sweetness are not both established by the source. A white wine or grape base alone does not distinguish Bianco from Rosso or dry vermouth. Prior closest comparison: Bianco.';
}
for(const id of ['c666-245','s6','sala-216-52']){
 const a=classificationAudit[id];a.closestStyle=a.style;a.previousBasis=a.basis;a.style='Undetermined';
 a.basis=id==='sala-216-52'?'The source uses dry white wine but allows sugar to taste. Finished sweetness is not documented; Secco is a possible comparison.':'The Garus addition documents a spice liqueur. Finished red color and cacao are not documented; the earlier Rosso comparison is provisional.';
}
const catalogStyleName=s=>s==='Undetermined'?'Classification pending':s==='Specialty wine'?'Historical wine-base variant':vermouthCardByKey[s]?.[2]||vermouthDisplayLabels[s]||s;
function catalogPath(rec){
 const style=styleFor(rec),core=coreCatalogRecord(rec);
 if(!core)return {type:rec.category,group:guideEntry(style)[1],style};
 const type=rec.category;
 const group=style==='Undetermined'?'Classification pending':type==='Vermouth'?(vermouthCardByKey[style]?.[3]||(style==='Specialty wine'?'Specialty / Riserva':'Classification pending')):guideEntry(style)[1];
 return {type,group,style};
}
function catalogValues(){
 return {type:document.getElementById('catalogFamily').value,group:document.getElementById('catalogGroup').value,style:document.getElementById('catalogStyle').value};
}
function fillCatalogSelect(id,entries,current,placeholder){
 const e=document.getElementById(id);e.innerHTML='<option value="">'+safeHTML(placeholder)+'</option>'+entries.map(([v,label])=>'<option value="'+safeHTML(v.toLowerCase())+'">'+safeHTML(label)+'</option>').join('');
 e.value=entries.some(([v])=>v.toLowerCase()===current)?current:'';
}
refreshStyleFilters=function(){
 const old=catalogValues(),paths=catalogCore.map(catalogPath);
 fillCatalogSelect('catalogFamily',[['Amaro','Amaro'],['Vermouth','Vermouth']],old.type,'All types');
 const type=document.getElementById('catalogFamily').value;
 const groups=[...new Set([...(type!=='vermouth'?['Light and citrus','Herbal','Rich and aromatic','Distinctive bitters']:[]),...(type!=='amaro'?[...new Set(vermouthCards.map(c=>c[3]))]:[]),'Classification pending'])];
 fillCatalogSelect('catalogGroup',groups.map(g=>[g,g]),old.group,'All groups');
 const group=document.getElementById('catalogGroup').value;
 const taxonomy=[...guide.filter(g=>guideFamily(g[0])==='Amaro').map(g=>({type:'Amaro',group:g[1],style:g[0]})),...vermouthCards.map(c=>({type:'Vermouth',group:c[3],style:c[0]})),{type:'Vermouth',group:'Specialty / Riserva',style:'Specialty wine'},...['Amaro','Vermouth'].map(type=>({type,group:'Classification pending',style:'Undetermined'}))];
 const styles=[...new Set(taxonomy.filter(p=>(!type||p.type.toLowerCase()===type)&&(!group||p.group.toLowerCase()===group)).map(p=>p.style))];
 fillCatalogSelect('catalogStyle',styles.map(s=>[s,catalogStyleName(s)]),old.style,'All styles');
};
let catalogSort='name';
drawCatalog=function(){
 const h=safeHTML,{type,group,style}=catalogValues(),q=document.getElementById('catalogSearch').value.toLowerCase().trim(),book=document.getElementById('catalogBook').value.toLowerCase(),favorite=document.getElementById('catalogStatus').value==='Favorites'||document.getElementById('catalogStatus').value==='favorites';
 const filtered=catalogCore.filter(r=>{
  const p=catalogPath(r),d=detailFor(r);
  return (!type||p.type.toLowerCase()===type)&&(!group||p.group.toLowerCase()===group)&&(!style||p.style.toLowerCase()===style)&&(!book||r.book.toLowerCase()===book)&&(!favorite||catPrefs[r.id]?.favorite)&&(!q||[r.title,r.english,r.book,r.year,r.page,p.type,p.group,catalogStyleName(p.style),...(d?.ingredients||[]),d?.method].join(' ').toLowerCase().includes(q));
 }).sort((a,b)=>catalogSort==='style'?catalogStyleName(styleFor(a)).localeCompare(catalogStyleName(styleFor(b)))||a.title.localeCompare(b.title):catalogSort==='source'?a.book.localeCompare(b.book)||a.title.localeCompare(b.title):a.title.localeCompare(b.title,undefined,{sensitivity:'base',numeric:true})||a.book.localeCompare(b.book));
 const n=25,last=Math.max(0,Math.ceil(filtered.length/n)-1);catPage=Math.min(last,Math.max(0,catPage));
 document.getElementById('catalogCount').textContent=filtered.length+' recipes';
 document.getElementById('catalogPage').textContent='Page '+(catPage+1)+' of '+(last+1);
 document.getElementById('catalogPrev').disabled=catPage===0;document.getElementById('catalogNext').disabled=catPage===last;
 const duplicateTitles=new Set(catalogCore.filter((r,i,a)=>a.some((o,j)=>j!==i&&o.title===r.title)).map(r=>r.title));
 document.getElementById('catalogRows').innerHTML=filtered.slice(catPage*n,(catPage+1)*n).map(r=>{
  const p=catalogPath(r);
  return '<tr data-record="'+h(r.id)+'"><td><a class="catalog-title" href="#historical/'+encodeURIComponent(r.id)+'">'+h(r.title)+'</a>'+(r.english&&r.english.toLowerCase()!==r.title.toLowerCase()?'<small>'+h(r.english)+'</small>':'')+(duplicateTitles.has(r.title)?'<small>'+h(r.book)+' · p. '+h(r.page)+'</small>':'')+'</td><td>'+h(p.type)+'</td><td>'+h(p.group==='Classification pending'?'—':p.group)+'</td><td>'+h(catalogStyleName(p.style))+'</td></tr>';
 }).join('')||'<tr><td colspan="4">No matching recipes.</td></tr>';
 document.getElementById('catalogFavorites')?.setAttribute('aria-pressed',String(favorite));
};
browseStyle=function(s){
 const family=guideFamily(s);
 if(family==='Preparations'){location.hash='preparation-index';return}
 if(!['Amaro','Vermouth'].includes(family)&&s!=='Undetermined'){location.hash='related-archive';return}
 catEls.forEach(e=>e.value='');document.getElementById('catalogScope').value='finished';
 refreshStyleFilters();
 const example=catalogCore.find(r=>styleFor(r)===s);
 if(example){
  const p=catalogPath(example);
  document.getElementById('catalogFamily').value=p.type.toLowerCase();refreshStyleFilters();
  document.getElementById('catalogGroup').value=p.group.toLowerCase();refreshStyleFilters();
  document.getElementById('catalogStyle').value=s.toLowerCase();
 }else{
  // No direct records: show an empty result for the selected style.
  const f=document.getElementById('catalogFamily');f.value=family.toLowerCase();refreshStyleFilters();
  const g=document.getElementById('catalogGroup');g.value=(vermouthCardByKey[s]?.[3]||guideEntry(s)[1]).toLowerCase();refreshStyleFilters();document.getElementById('catalogStyle').value=s.toLowerCase();
 }
 catPage=0;drawCatalog();location.hash='catalog';
};
let catalogReturnHash='#catalog';
openRecipe=function(id){
 if(!historicalCatalog.some(r=>r.id===id))return;
 if(!location.hash.startsWith('#historical/'))catalogReturnHash=location.hash||'#catalog';
 location.hash='historical/'+encodeURIComponent(id);
};
function renderHistoricalPage(id,section){
 const h=safeHTML,r=historicalCatalog.find(r=>r.id===id);
 if(!r){section.innerHTML='<h1>Recipe unavailable</h1><a href="#catalog">Back to catalog</a>';return}
 const d=detailFor(r),p=catalogPath(r),a=classificationAudit[id]||{},source=d?.url||r.url,match=compareFor(r);
 const model=recipeModel(r),rows=match?.[1]?.rows;
 if(catalogCore.some(x=>x.id===id))setRecipeJsonLd(model);else clearRecipeJsonLd();
 const sourceBook=r.year==='3rd ed.'?'1911 (third edition)':r.year;
 const links=(d?.epubPages||[]).map(page=>'<a href="castoldi-source/'+h(page)+'.jpg" target="_blank" rel="noopener">Page '+h(page)+'</a>').join(' · ');
 const favorite=!!catPrefs[id]?.favorite;
 const bookTitle=sources.find(b=>b.id===r.book.toLowerCase())?.title;
 section.innerHTML='<nav class="record-back"><a href="'+h(catalogReturnHash.startsWith('#historical/')?'#catalog':catalogReturnHash)+'" id="historicalBack">Back to '+(catalogReturnHash==='#catalog'||catalogReturnHash==='#view-catalog'?'catalog':'previous page')+'</a>'+(catalogReturnHash!=='#catalog'&&catalogReturnHash!=='#view-catalog'?' <a href="#catalog">Historical Catalog</a>':'')+'</nav><article class="recipe-detail-card historical-recipe-detail"><header class="record-header"><h1>'+h(r.title)+'</h1>'+(r.english&&r.english.toLowerCase()!==r.title.toLowerCase()?'<p>'+h(r.english)+'</p>':'')+'<p class="record-breadcrumb">'+h(p.type)+' · '+h(p.group)+' · '+h(catalogStyleName(p.style))+'</p><button class="print" id="recordFavorite" aria-pressed="'+favorite+'">'+(favorite?'Favorited':'Favorite')+'</button></header>'+
 recipeBodyHTML(model)+
 (d?.relatedRecipe?'<p><button class="text-action" data-open-historical="'+h(d.relatedRecipe)+'">Read related formula</button></p>':'')+
 (!reviewedRecipes[id]&&rows?'<details class="panel"><summary>Structured quantity comparison</summary><div class="table-wrap"><table><thead><tr><th>Ingredient</th><th>Original quantity / proportional amount where documented</th></tr></thead><tbody>'+Object.entries(rows).map(([k,v])=>'<tr><td>'+h(k)+'</td><td>'+h(v)+'</td></tr>').join('')+'</tbody></table></div></details>':'')+
 componentLinksHTML(r)+(r.anchor?'<p><a href="#'+h(r.anchor)+'">Open our adaptation or preparation</a></p>':'')+
 (relatedMatchesHTML(r)?'<details class="panel"><summary>Related styles</summary>'+relatedMatchesHTML(r).replace('<strong>Related styles</strong>','')+'</details>':'')+
 '<div class="panel record-source"><h2>Source</h2><p>'+h(r.book)+(bookTitle?' · '+h(bookTitle):'')+' · '+h(sourceBook)+' · p. '+h(r.page)+'</p><p><a href="'+h(r.url||source)+'" target="_blank" rel="noopener">Original scan</a>'+(source&&source!==r.url?' · <a href="'+h(source)+'" target="_blank" rel="noopener">Transcription source</a>':'')+(links?' · '+links:'')+'</p></div>'+
 '<p class="note-status">Historical formulas are for reference, not validated for modern consumption.</p></article>';
 section.querySelector('#recordFavorite').onclick=()=>{catPrefs[id]={...catPrefs[id],favorite:!catPrefs[id]?.favorite};saveCat();renderHistoricalPage(id,section);drawCatalog()};
 section.querySelector('#historicalBack').onclick=e=>{if(history.length>1&&catalogReturnHash!==location.hash){e.preventDefault();location.hash=catalogReturnHash||'#catalog'}};
}
function setupCatalog(){
 const h=safeHTML,section=document.getElementById('catalog'),controls=section.querySelector('.catalog-controls'),legacy=document.createElement('div');legacy.hidden=true;
 // Existing controls keep their IDs for the original global search and favorite routes.
 const ids=['catalogSearch','catalogFamily','catalogGroup','catalogStyle','catalogBook'],labels=['Search','Type','Style group','Style','Book'];
 const compact=document.createElement('div');compact.className='catalog-simple-filters';
 ids.forEach((id,i)=>{const input=document.getElementById(id),label=input.closest('label');label.firstChild.textContent=labels[i];compact.append(label)});
 [...controls.children].forEach(el=>legacy.append(el));
 const listing=section.querySelector('.catalog-wrap'),pagination=section.querySelector('#catalogPage').closest('.toolbar'),count=section.querySelector('#catalogCount');
 section.replaceChildren(compact,legacy);
 const bar=document.createElement('div');bar.className='catalog-list-toolbar';bar.innerHTML='<button type="button" class="print" id="catalogFavorites" aria-pressed="false">Favorites</button><button type="button" class="print" id="catalogClear">Clear filters</button><label>Sort <select id="catalogSort"><option value="name">Name</option><option value="style">Style</option><option value="source">Book</option></select></label>';bar.prepend(count);
 section.append(bar,listing,pagination);
 listing.querySelector('thead').innerHTML='<tr><th scope="col">Recipe</th><th scope="col">Type</th><th scope="col">Style group</th><th scope="col">Style</th></tr>';
 document.getElementById('catalogSearch').placeholder='Recipe, ingredient or keyword';
 document.getElementById('catalogFamily').onchange=()=>{document.getElementById('catalogGroup').value='';document.getElementById('catalogStyle').value='';refreshStyleFilters();catPage=0;drawCatalog()};
 document.getElementById('catalogGroup').onchange=()=>{document.getElementById('catalogStyle').value='';refreshStyleFilters();catPage=0;drawCatalog()};
 document.getElementById('catalogSort').onchange=e=>{catalogSort=e.target.value;catPage=0;drawCatalog()};
 document.getElementById('catalogFavorites').onclick=()=>{const status=document.getElementById('catalogStatus');status.value=status.value?'':'Favorites';catPage=0;drawCatalog()};
 document.getElementById('catalogClear').onclick=()=>{catEls.forEach(e=>e.value='');refreshStyleFilters();catPage=0;drawCatalog()};
 listing.addEventListener('click',e=>{const row=e.target.closest('[data-record]');if(!row)return;if(!e.target.closest('a,button'))openRecipe(row.dataset.record);else if(!location.hash.startsWith('#historical/'))catalogReturnHash=location.hash||'#catalog'});
 refreshStyleFilters();drawCatalog();
 const archive=document.createElement('section');archive.id='related-archive';archive.className='section';
 archive.innerHTML='<h2>Related historical records</h2><p>Other complete beverages and historical discussions retained as source references. Supporting extracts and methods are in Ingredients & Methods.</p>'+[...new Set(catalogRelated.map(r=>r.category))].map(cat=>'<details class="panel"><summary>'+h(cat)+' ('+catalogRelated.filter(r=>r.category===cat).length+')</summary><ul>'+catalogRelated.filter(r=>r.category===cat).map(r=>'<li><button class="text-action" data-open-historical="'+h(r.id)+'">'+h(r.title)+'</button> · '+h(r.book)+' · p. '+h(r.page)+'</li>').join('')+'</ul></details>').join('');
 document.getElementById('sources').after(archive);
 return archive;
}
