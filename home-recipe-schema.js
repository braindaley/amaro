// Original recipes use the same ingredient/stage model as the historical catalog.
// The original baseline quantities in index.html remain authoritative.
const homeTitles={cynar:'Cynar-inspired Carciofo',averna:'Averna-inspired Amaro',ramazzotti:'Ramazzotti-inspired Amaro',alpine:'Braulio-inspired Alpine Amaro',cocchi:'Cocchi-inspired Rosso',carpano:'Carpano Antica-inspired Vanigliato'};
function homeIngredient(name,value,note='',componentId=''){
 const match=String(value).match(/^([\d.,–\-¼⅛⅜]+(?:\s*[–-]\s*[\d.,]+)?)\s+(g|ml|L|pods?|beans?|whole)$/i);
 return match?ingredient(name,match[1],match[2],note,componentId):ingredient(name,value,'',note,componentId);
}
function homeStyleFields(style,type){
 return {type,style,group:type==='Vermouth'?(vermouthCardByKey[style]?.[3]||'Specialty / Riserva'):guideEntry(style)[1]};
}
function homeSourceRefs(id){
 return (recipeBookRefs[id]||[]).map(f=>({...f,rec:historicalCatalog.find(x=>x.id===f.id),rows:f.rows||historicFormulas[f.formula].rows}));
}
function homeRecipeModel(x){
 const p=homeProfiles[x.id],wine=isVermouth(x),steps=recipeBookSteps(x),style=recipeStyles[x.id],refs=homeSourceRefs(x.id);
 const rows=x.rows.filter(row=>row[1]!=='—').map(([k,v])=>homeIngredient(recipeBookRowName(k),k==='Dry Pinot Grigio'?'To 375 ml after blending':v));
 const pick=name=>rows.find(i=>i.name===name);
 const botanicals=rows.filter(i=>!['White sugar','Filtered water','Dry Pinot Grigio','Dried figs'].includes(i.name));
 const sugarWater=wine?homeIngredient('Filtered water','As little as needed','For syrup only'):{...pick('Filtered water'),note:'For syrup and final dilution to 375 ml'};
 // Water is listed once; the preparation and final volume instructions divide it.
 const stages=[stage('Alcoholic extraction',botanicals,steps.slice(0,wine?3:4))];
 if(x.id==='carpano')stages.push(stage('Fig-infused wine',[pick('Dried figs')],[steps[3]]));
 stages.push(stage('Sweetening',[pick('White sugar'),sugarWater], [steps[wine?(x.id==='carpano'?4:3):4]]));
 stages.push(stage('Blend and finish',wine?[pick('Dry Pinot Grigio')]:[],[steps.at(-2)]));
 stages.push(stage('Bottle and rest',[],[steps.at(-1)]));
 const alcohol=wine?'14.8–15.6% illustrative (250–275 ml wine at 12%)':(p.vodka*.4/375*100).toFixed(1)+'% estimated';
 const note=wine?'Alcohol depends on the actual wine volume and labeled strength. The retained 64 ml of vodka contributes 6.8 percentage points. Use (25.6 + wine ml × wine ABV as a decimal) ÷ 375 × 100. Added sugar excludes wine sugars'+(x.id==='carpano'?' and sugars extracted from figs':'')+'. Our wormwood-free formulation is a vermouth-style aromatized wine.':'Alcohol assumes the retained extract is equivalent to 40% vodka; extraction and filtration can change the actual strength. Added sugar is the weighed starting amount, not a laboratory analysis.';
 return {id:x.id,name:homeTitles[x.id],description:p.target,kind:'home',...homeStyleFields(style,wine?'Vermouth':'Amaro'),yield:'375 ml',status:'Untested',targetAlcohol:x.abv,alcohol,addedSugar:p.sugar,addedSugarDensity:Math.round(p.sugar/.375),infusion:wine?(x.id==='carpano'?'3–5 days initial check; figs 24 hours separately':'3–5 days initial check; extend as needed'):p.window,rest:wine?'About 1 week':(x.id==='cynar'||x.id==='averna'?'About 2 weeks':'1–2 weeks'),storage:wine?'Refrigerate; 1–3 weeks for best quality. Shelf life not validated.':'Refrigerate; room-temperature shelf life not validated.',note,stages,refs};
}
const homeTrials=[
 {id:'strucchi-vaniglia',name:'Vermouth alla Vaniglia',style:'Vanilla',description:'Rich, sweet and aromatic; a Strucchi-inspired trial, not a commercial formula.',ids:['s9','c668-250'],addedSugar:null,rest:'2–3 days',note:'The 100.5 L printed component total is normalized proportionally. Our ordinary vermouth and botanical extract are untested substitutes, not the original proprietary preparations. Added sugar from syrup and base depends on their actual concentrations.',ingredients:[['Ordinary sweet vermouth','To 375 ml (about 313.4 ml)','','ordinary-vermouth'],['Sugar syrup','48.5 ml','','simple-syrup'],['Bourbon vanilla tincture','5.6 ml','','vanilla-tincture'],['95% potable spirit','5.6 ml'],['Botanical vermouth extract','1.9 ml','','vermouth-extract']],steps:['Prepare the ordinary vermouth, syrup, tincture and extract using the linked recipes.','Combine cooled syrup, tincture, spirit and botanical extract. Add ordinary sweet vermouth until exactly 375 ml. Mix cold; never heat alcohol.','Bottle in a clean container, refrigerate and rest for 2–3 days. Reserve a sample of the base for comparison.']},
 {id:'vanilla-historical-ii',name:'Vermouth alla vaniglia, formula II',style:'Vanilla',description:'Castoldi’s second vanilla variant; no extra botanical extract.',ids:['c668-251'],addedSugar:24.4,rest:'2–3 days',note:'Original proportions: 96 L finished vermouth, 6.5 kg sugar, 1.5 L alcohol and 1.5 L vanilla spirit made with 100 g vanilla per L absolute alcohol. Our tincture differs slightly in strength. The base contributes its own sugar and alcohol.',ingredients:[['White sugar','24.4 g'],['95% potable spirit','5.6 ml'],['Vanilla tincture','5.6 ml','','vanilla-tincture'],['Ordinary sweet vermouth','To 375 ml','','ordinary-vermouth']],steps:['Prepare the vanilla tincture and ordinary sweet vermouth. Dissolve the sugar in a portion of the base at room temperature.','Stir in the vanilla tincture and spirit, then add the base until exactly 375 ml.','Bottle cold, refrigerate and rest for 2–3 days before comparing to formula I.']},
 {id:'americano-historical',name:'Vermouth all’amaro o Americano',style:'Bitter / Americano',description:'A bitter vermouth with a finished amaro or other selected bitter.',ids:['c666-244','s5'],addedSugar:18.75,rest:'2–3 days',note:'Original: 5–10 L selected bitter, 5 kg sugar dissolved in 5 L vermouth, 1 L extract and ordinary vermouth to 100 L. Historical colorants omitted. The extract is our substitute. Half the sugar is a separate trial, not the baseline.',ingredients:[['Finished bitter liqueur','18.75–37.5 ml','Choose and record the liqueur','cynar'],['White sugar','18.75 g'],['Botanical vermouth extract','3.75 ml','','vermouth-extract'],['Ordinary sweet vermouth','To 375 ml','','ordinary-vermouth']],steps:['Dissolve sugar in a little ordinary vermouth at room temperature.','Stir in the chosen bitter and extract. Top up with ordinary vermouth until exactly 375 ml. Record the actual ratios.','Bottle, refrigerate and rest for 2–3 days before tasting.']},
 {id:'marsala-historical',name:'Vermouth al Marsala',style:'Specialty wine',description:'A fortified wine specialty inspired by Castoldi’s Marsala formula.',ids:['c667-249','s8'],addedSugar:37.5,rest:'2–3 days',note:'Castoldi lists 85 L Marsala; Strucchi lists 81 L. This trial preserves our earlier Castoldi-inspired quantities, finishing to volume. Dry Marsala and our homemade extract are adaptation choices.',ingredients:[['White sugar','37.5 g'],['Filtered water','37.5 ml'],['Botanical vermouth extract','11.25 ml','','vermouth-extract'],['Dry Marsala','To 375 ml']],steps:['Dissolve the listed sugar in the water and cool completely.','Add the extract and Marsala until exactly 375 ml. Mix cold and fine-filter.','Bottle, refrigerate and rest for 2–3 days. Reduce sugar only as a separately recorded trial.']}
];
function trialModel(t){
 return {...t,kind:'home',...homeStyleFields(t.style,'Vermouth'),yield:'375 ml',status:'Experimental · Untested',alcohol:'Depends on measured component strengths and volumes',addedSugarDensity:t.addedSugar==null?null:Math.round(t.addedSugar/.375),storage:'Refrigerate; shelf stability unverified.',stages:[stage('Preparation and blending',t.ingredients.map(a=>homeIngredient(...a)),t.steps)],refs:t.ids.map(id=>({id,rec:historicalCatalog.find(r=>r.id===id)}))};
}
function homeFactsHTML(m){
 const h=safeHTML;
 const fields=[['Yield',m.yield],['Status',m.status],['Alcohol',m.alcohol],...(m.targetAlcohol?[['Alcohol target',m.targetAlcohol]]:[]),['Added sugar',m.addedSugarDensity==null?'Depends on base and syrup':m.addedSugar+' g · '+m.addedSugarDensity+' g/L'],...(m.infusion?[['Infusion',m.infusion]]:[]),['Rest',m.rest],['Storage',m.storage]];
 return recipeFactsHTML(fields);
}
function homeStepsHTML(m){
 const h=safeHTML;
 return '<h2>Instructions</h2><div class="home-recipe-stages">'+m.stages.filter(s=>s.steps.length).map(s=>'<section><h3>'+h(s.name)+'</h3><ol class="record-steps">'+s.steps.map(t=>'<li>'+h(t)+'</li>').join('')+'</ol></section>').join('')+'</div>';
}
function homeRefsHTML(m){
 const h=safeHTML;
 return '<details class="recipe-source-notes"><summary>Historical sources and influence</summary><ul>'+m.refs.filter(f=>f.rec).map(f=>'<li><button type="button" class="text-action" data-open-historical="'+h(f.id)+'">'+h(f.rec.book+' · '+f.rec.title)+'</button> · p. '+h(f.rec.page)+(f.note?'. '+h(f.note):'')+'</li>').join('')+'</ul></details>';
}
function homeComparisonHTML(m){
 const h=safeHTML,refs=m.refs;
 const maps=refs.map(f=>Object.fromEntries(Object.entries(f.rows).map(([k,v])=>[recipeBookRowName(k),v])));
 const own=m.stages.flatMap(s=>s.ingredients),seen=new Set(own.map(i=>i.name));
 const renderRow=i=>'<tr><th scope="row">'+h(i.name)+'</th><td>'+h([i.quantity,i.unit].filter(Boolean).join(' '))+(i.note?'<small class="ingredient-note">'+h(i.note)+'</small>':'')+'</td>'+maps.map(f=>'<td>'+h(f[i.name]??'—')+'</td>').join('')+'</tr>';
 const groups=m.stages.filter(s=>s.ingredients.length).map(s=>'<tr class="ingredient-stage"><th colspan="4" scope="colgroup">'+h(s.name)+'</th></tr>'+s.ingredients.map(renderRow).join('')).join('');
 const extra=[...new Set(maps.flatMap(Object.keys))].filter(k=>!seen.has(k));
 const headers=refs.map(f=>'<th scope="col"><span class="comparison-source">'+h(f.rec.book)+' · '+h(f.rec.year==='3rd ed.'?'1911':f.rec.year)+'</span><strong>'+h(f.rec.title)+'</strong><small>'+h(f.relation)+'</small><small>'+h(f.formula==='alpine'||f.formula==='vanillaC'?'Original + proportional finish':'Original quantities')+'</small><button type="button" class="text-action" data-open-historical="'+h(f.id)+'">Read formula · p. '+h(f.rec.page)+'</button></th>').join('');
 return '<h2>Ingredients and historical comparisons</h2><p class="note-status">Historical columns are research references only and may contain unsuitable ingredients. A dash means an ingredient is not separately listed.</p><div class="table-wrap"><table class="comparison-table recipe-book-table"><thead><tr><th scope="col">Ingredient</th><th scope="col">Our recipe<br>375 ml</th>'+headers+'</tr></thead><tbody>'+groups+(extra.length?'<tr class="ingredient-stage"><th colspan="4" scope="colgroup">Historical ingredients only</th></tr>'+extra.map(k=>renderRow(ingredient(k,'—'))).join(''):'')+'</tbody></table></div>';
}
function homeTrialIngredientsHTML(m){
 const h=safeHTML;
 return '<h2>Ingredients</h2><div class="table-wrap"><table><thead><tr><th scope="col">Ingredient</th><th scope="col">Our recipe (375 ml)</th></tr></thead><tbody>'+m.stages.flatMap(s=>s.ingredients).map(i=>'<tr><th scope="row">'+(i.componentId?'<a href="#'+h(i.componentId)+'">'+h(i.name)+'</a>':h(i.name))+'</th><td>'+h([i.quantity,i.unit].filter(Boolean).join(' '))+(i.note?'<small class="ingredient-note">'+h(i.note)+'</small>':'')+'</td></tr>').join('')+'</tbody></table></div>';
}
function homeRecipeHTML(m,trial=false){
 const h=safeHTML;
 return '<header class="record-header home-record-header"><h1>'+h(m.name)+'</h1><p class="record-breadcrumb">'+h(m.type)+' · '+h(m.group)+' · '+styleLink(m.style,catalogStyleName(m.style))+'</p><p>'+h(m.description)+'</p></header>'+homeFactsHTML(m)+(m.id==='cynar'?'<p class="note-status">No historical artichoke formula has been verified; comparisons illustrate broader bitter-making techniques.</p>':'')+(trial?homeTrialIngredientsHTML(m):homeComparisonHTML(m))+homeStepsHTML(m)+'<p class="note-status">'+h(m.note)+'</p>'+homeRefsHTML(m);
}
const homeModels=r.map(homeRecipeModel);
const experimentalModels=homeTrials.map(trialModel);
const allHomeModels=[...homeModels,...experimentalModels];
const homeRecipeById=new Map(allHomeModels.map(m=>[m.id,m]));
const homeRecipeHref=id=>'#recipe/'+encodeURIComponent(id);
function homeRecipeCardHTML(m){
 const h=safeHTML,experimental=m.status.includes('Experimental');
 const alcohol=experimental?'':m.alcohol.replace(' illustrative (250–275 ml wine at 12%)',' estimated').replace(' estimated','');
 return '<article class="home-recipe-card"><div class="recipe-card-main"><p class="recipe-card-style">'+h(catalogStyleName(m.style))+'</p><h3>'+h(m.name)+'</h3><p class="recipe-card-description">'+h(m.description)+'</p></div><div class="recipe-card-bottom"><span>'+h(m.yield)+(alcohol?' · '+h(alcohol)+' alcohol (est.)':'')+'</span><span class="recipe-card-status">Untested</span></div><a class="home-recipe-card-link" aria-label="View recipe: '+h(m.name)+'" href="'+h(homeRecipeHref(m.id))+'">View recipe</a></article>';
}
function setupHomeRecipeListing(){
 const list=document.getElementById('recipeList');
 list.innerHTML=['Amaro','Vermouth'].map(type=>'<h2 id="recipe-'+type.toLowerCase()+'">'+type+'</h2><div class="home-recipe-grid">'+homeModels.filter(m=>m.type===type).map(homeRecipeCardHTML).join('')+'</div>').join('');
 const recipes=document.getElementById('recipes');recipes.querySelector('.toolbar')?.remove();recipes.querySelector('.section-intro')?.remove();
 // Standalone preparations have already been moved out of the trials section.
 document.getElementById('discoveries').innerHTML='<h2>Experimental Recipes</h2><div class="home-recipe-grid">'+experimentalModels.map(homeRecipeCardHTML).join('')+'</div>';
}
function renderHomeRecipePage(id,section,variations){
 const m=homeRecipeById.get(id),h=safeHTML;
 if(!m){section.innerHTML='<nav class="record-back"><a href="#view-library">Back to Our Recipes</a></nav><h1>Recipe not found</h1>';return}
 const trial=experimentalModels.some(x=>x.id===id);
 section.innerHTML='<nav class="record-back" aria-label="Recipe navigation"><a href="#'+(trial?'discoveries':'recipe-'+m.type.toLowerCase())+'">Back to '+(trial?'Experimental Recipes':'Our Recipes')+'</a><button type="button" class="print" data-print-recipe>Print recipe</button></nav><article class="recipe-detail-card home-recipe-detail">'+homeRecipeHTML(m,trial)+'</article>';
 section.querySelector('[data-print-recipe]').addEventListener('click',()=>window.print());
 const proposal=variations.get(id);
 if(proposal){const el=document.createElement('div');el.className='home-recipe-proposals';el.innerHTML='<h2>Proposed variations</h2><p class="note-status">Untested changes, separate from the baseline recipe.</p>';el.append(proposal.cloneNode(true));section.querySelector('article').append(el);}
}
function setHomeRecipeJsonLd(view,id){
 document.getElementById('home-recipe-jsonld')?.remove();
 let data;
 if(view==='recipe'){
  const model=homeRecipeById.get(id);if(!model)return;
  data={...recipeJsonLd(model),url:location.origin+location.pathname+homeRecipeHref(id)};
 }else if(view==='library'){
  data={'@context':'https://schema.org','@type':'ItemList',name:'Our Recipes',itemListElement:allHomeModels.map((m,i)=>({'@type':'ListItem',position:i+1,name:m.name,url:location.origin+location.pathname+homeRecipeHref(m.id)}))};
 }else return;
 const el=document.createElement('script');el.id='home-recipe-jsonld';el.type='application/ld+json';el.textContent=JSON.stringify(data);document.head.append(el);
}
