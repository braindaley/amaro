// Curated historical comparisons for the home recipe book. Source quantities are
// retained unless a finished yield is documented; extraction stocks stay separate.
const recipeBookRefs={
 cynar:[
  {id:'c595-69',relation:'Earthy bitter analogue',note:'Burnt sugar, rhubarb and bitter roots illustrate the dark, earthy profile. No artichoke is listed; historical only.',rows:{'Aloe':'10 g','Licorice juice':'50 g','Rhubarb root':'20 g','Columbo root':'20 g','Anise':'20 g','Quassia wood':'10 g','Red wine':'6 L','Burnt sugar':'500 g','60% spirit':'4 L'}},
  {id:'sala-127-40',relation:'Root-and-spice analogue',note:'Root, citrus and spice maceration followed by sweetening and filtration. No artichoke is listed.',formula:'garibaldi'}
 ],
 averna:[
  {id:'sala-100-6',relation:'Citrus and caramel analogue',note:'Orange, gentian and caramel coloring; a Picon formula, not a Cola recipe.',rows:{'Spirit (strength unspecified)':'2.5 L','Filtered water':'20 L','Dark honey':'1 kg','Sweet orange peel':'50 g','Clove':'6 g','Calamus':'20 g','Cinchona':'50 g','Gentian root':'50 g','Galangal':'75 g','Caramel coloring':'Unspecified'}},
  {id:'c576-23',relation:'Citrus and spice analogue',note:'Orange, gentian, warm spice and caramel. Finished sweetness and yield are unspecified.',rows:{'Pernambuco wood':'40 g','Coriander seeds':'24 g','Cinnamon chips':'8 g','Bitter orange peel':'30 g','Gentian root':'30 g','Anise':'4 g','Calamus':'8 g','85% spirit':'1.2 L','Filtered water':'0.8 L','Caramel coloring':'Unspecified'}}
 ],
 ramazzotti:[
  {id:'rf-546-felsina',relation:'Named Felsina formula',note:'Rossi prints the botanical figures without explicit units; retain them as printed. Theriac is an uncertain historical compound.',rows:{'Sweet orange peel':'20 (unit unstated)','Bitter orange peel':'10 (unit unstated)','Quassia wood':'20 (unit unstated)','Cinchona':'25 (unit unstated)','Theriac':'20 (unit unstated)','Calamus':'15 (unit unstated)','Tamarind extract':'50 (unit unstated)','90° spirit':'2 L','Filtered water':'3 L','White sugar':'1.5 kg'}},
  {id:'sala-99-4',relation:'Named Felsina formula',note:'Sala uses an eight-day maceration, then blends and filters. Final yield is not given.',formula:'felsina'}
 ],
 alpine:[
  {id:'c610-116',relation:'Named Alpine formula',note:'Printed finished yield 20 L at 30% alcohol. Parenthetical values for finishing liquids and sugar are proportional to 375 ml; stock botanicals remain unscaled.',formula:'alpine'},
  {id:'sala-130-43',relation:'Named Alpine formula',note:'Six-day maceration followed by sweetening and filtration. Ingredients specify dark honey; the method calls it sugar.',rows:{'Roman wormwood':'50 g','Gentle wormwood':'50 g','Pontic wormwood':'50 g','Alpine ginepiglio':'50 g','Alpine génépy':'50 g','Mace':'25 g','Cinnamon chips':'25 g','Coriander seeds':'25 g','Spirit (strength unspecified)':'5 L','Filtered water':'9 L','Dark honey':'6 kg'}}
 ],
 cocchi:[
  {id:'sala-209-46',relation:'Traditional Turin vermouth',note:'Separate bitter and aromatic infusions are blended to taste. Cacao is not listed; this is a method and botanical comparison.',formula:'torino2'},
  {id:'c655-208',relation:'Traditional wine maceration',note:'Oliviero’s 100 L white-wine base, with no stated finished yield or sugar. Cacao is not listed. Quantities follow the checked source summary.',rows:{'Coriander seeds':'500 g','Bitter orange peel':'250 g','Orris':'250 g','Elderflowers':'250 g','Red cinchona':'150 g','Calamus':'150 g','Greater wormwood':'125 g','Blessed thistle':'125 g','Elecampane':'125 g','Lesser centaury':'125 g','Germander':'125 g','Cassia cinnamon':'130 g','Angelica root':'60 g','Galangal':'50 g','Nutmeg':'50 g','Clove':'50 g','White wine':'100 L','Optional historical finish':'Bitter almond peel tincture (see source) or 3 L cognac'}}
 ],
 carpano:[
  {id:'c668-250',relation:'Named vanilla vermouth',note:'Nominal 100 L batch. Parentheses show proportional 375 ml equivalents; stock recipe remains separate and actual volume may differ.',formula:'vanillaC'},
  {id:'sala-211-47',relation:'Turin vanilla formula',note:'Vanilla is present in the mixed extract. Actual extract dose and finished yield are not stated.',formula:'torino3'}
 ]
};
recipeStyles.cocchi='Sweet red';
function recipeBookRowName(k){
 const aliases={'40% vodka, retained':'40% vodka (retained)','Cinnamon':'Cinnamon chips','Cloves':'Clove','Rhubarb':'Rhubarb root'};
 return aliases[k]||k;
}
function recipeBookSteps(x){
 const steps=homeSteps(x);
 // Maintain the existing home ingredient quantities. Wine and water are finishing
 // liquids; the actual amount must be measured at the end, after sweetening.
 steps[0]=steps[0].replace('weigh all ingredients in the original column','weigh the listed amounts in Our recipe');
 steps[1]=steps[1].replace('from the original column','from Our recipe');
 if(x.id==='cocchi'||x.id==='carpano'){
  steps[1]=steps[1].replace('every other botanical from Our recipe','every other listed botanical');
  if(x.id==='carpano'){
   steps[1]=steps[1].replace('place every other listed botanical (except figs, if applicable) in the remaining 49 ml','reserve a small portion of the remaining 49 ml for the vanilla separately; place all other listed botanicals (except figs) in the rest');
   steps[2]=steps[2].replace('Blend the gentian tincture gradually','Blend the vanilla tincture and gentian tincture gradually');
  }
  const i=steps.findIndex(s=>s.startsWith('Measure about 240 ml'));
  steps[i]='Begin with a portion of the '+(x.id==='carpano'?'fig-infused and plain Pinot Grigio':'dry Pinot Grigio')+', stir in the 64 ml retained extract and all cooled syrup, then add wine gradually until the total is exactly 375 ml. Record the actual wine volume. The syrup and dissolved sugar take up volume, so the wine is measured to the final mark.';
  steps[steps.length-1]=steps.at(-1).replace('Estimate alcohol from actual retained vodka and wine volumes and their labeled strengths.','Estimate alcohol as (64 × 0.40 + actual wine ml × labeled wine alcohol as a fraction) ÷ 375 × 100. The final strength is an estimate; the amount of wine and syrup determines whether the target is reached.');
 }
 return steps;
}
renderHistoricalComparisons=function(recipes){
 const h=safeHTML,el=document.getElementById('recipeList');
 const all=recipes.map(x=>{
  const refs=recipeBookRefs[x.id].map(f=>({...f,rec:historicalCatalog.find(r=>r.id===f.id),rows:f.rows||historicFormulas[f.formula].rows}));
  const wine=x.id==='cocchi'||x.id==='carpano';
  const own=Object.fromEntries(x.rows.filter(row=>row[1]!=='—').map(([k,v])=>[recipeBookRowName(k),k==='Dry Pinot Grigio'?'To 375 ml after blending':v]));
  const maps=[own,...refs.map(f=>Object.fromEntries(Object.entries(f.rows).map(([k,v])=>[recipeBookRowName(k),v])))];
  const keys=[...new Set(maps.flatMap(Object.keys))];
  const title={cynar:'Cynar-inspired Carciofo',averna:'Averna-inspired Amaro',ramazzotti:'Ramazzotti-inspired Amaro',alpine:'Braulio-inspired Alpine Amaro',cocchi:'Cocchi-inspired Rosso',carpano:'Carpano Antica-inspired Vanigliato'}[x.id];
  const refHeader=f=>'<th scope="col"><span class="comparison-source">'+h(f.rec.book)+' · '+h(f.rec.year==='3rd ed.'?'1911':f.rec.year)+'</span><strong>'+h(f.rec.title)+'</strong><small>'+h(f.relation)+'</small><small>'+h(f.formula==='alpine'||f.formula==='vanillaC'?'Original + proportional finish':'Original quantities')+'</small><button type="button" class="text-action" data-open-historical="'+h(f.id)+'">Read formula · p. '+h(f.rec.page)+'</button></th>';
  return {wine,html:'<article class="recipe baseline-recipe" id="'+h(x.id)+'"><div class="recipe-header"><div><h3>'+h(title)+'</h3><p>'+styleLink(recipeStyles[x.id])+' · '+h(x.flavor)+'</p></div><div class="recipe-meta"><strong>'+h(x.abv)+' target alcohol</strong>375 ml · Untested</div></div>'+
  (x.id==='cynar'?'<p class="note-status">No historical artichoke formula has been verified. Both comparisons illustrate broader bitter-making traditions.</p>':'')+
  '<h4>Ingredients and historical comparisons</h4><div class="table-wrap"><table class="comparison-table recipe-book-table"><thead><tr><th scope="col">Ingredient</th><th scope="col">Our recipe<br>375 ml</th>'+refs.map(refHeader).join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><th scope="row">'+h(k)+'</th>'+maps.map(m=>'<td>'+h(m[k]??'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
  '<h4>Preparation</h4><ol class="recipe-book-steps">'+recipeBookSteps(x).map(t=>'<li>'+h(t)+'</li>').join('')+'</ol>'+
  (wine?'<p class="note-status">Uses our existing wormwood-free aromatized-wine formulation. Alcohol is estimated from the actual wine volume and strength.</p>':'')+
  '<details class="recipe-source-notes"><summary>Historical sources and influence</summary><ul>'+refs.map(f=>'<li><a href="'+h(f.rec.url)+'" target="_blank" rel="noopener">'+h(f.rec.book+' · '+f.rec.title)+'</a> · p. '+h(f.rec.page)+'. '+h(f.note)+'</li>').join('')+'</ul></details></article>'}
 });
 el.innerHTML='<h2 id="recipe-amaro">Amaro</h2>'+all.filter(x=>!x.wine).map(x=>x.html).join('')+'<h2 id="recipe-vermouth">Vermouth</h2>'+all.filter(x=>x.wine).map(x=>x.html).join('');
};
