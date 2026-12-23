const safeHTML=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const detailFor=r=>researchedFormulas[r.id]||[...salaHistoricalDetails,...additionalHistoricalDetails,...historicalDetails].find(d=>d.book===r.book&&d.title.toLowerCase()===r.title.toLowerCase());
const guide=[
['Aperitivo','Light and citrus','Bright bitters for aperitif use; citrus and bitter botanicals.','Campari, Aperol'],
['Citrus','Light and citrus','Orange or lemon peel is prominent alongside herbs.','Nonino, Montenegro'],
['Génépy','Herbal','Alpine Artemisia aromas, often floral and grassy.','Dolin Génépy'],
['Alpine','Herbal','Mountain herbs, juniper, pine or other forest aromas.','Braulio'],
['Fernet','Herbal','Intense medicinal, root and often mint flavors.','Fernet-Branca'],
['Kräuterlikör','Herbal','Central European herbal bitter liqueur tradition.','Jägermeister, Becherovka'],
['Sweet','Rich and aromatic','Rounded sweetness and approachable botanical balance.','Meletti'],
['Aromatic','Rich and aromatic','Mixed herbs and aromatic spices without a single defining botanical.','Lucano, Luxardo Abano'],
['Cola','Rich and aromatic','Caramel, citrus and warm-spice character.','Averna'],
['Felsina','Rich and aromatic','Historical named family associated with Ramazzotti and other Felsina formulas; recipes can differ substantially.','Ramazzotti, Schiavo Felsina'],
['Carciofo','Distinctive bitters','Artichoke or related thistle botanicals.','Cynar'],
['China','Distinctive bitters','Cinchona bark-based spirit bitter.','Elixir China'],
['Rabarbaro','Distinctive bitters','Chinese rhubarb root, earthy or smoky.','Sfumato, Zucca'],
['Tartufo','Distinctive bitters','Truffle-accented amaro.','Amaro al Tartufo'],
['Sweet red','Vermouth','Rounded sweet vermouth with a red or brown appearance. The base wine may be white.','Martini Rosso'],
['Cacao and spice','Vermouth','Sweet aromatic vermouth with cacao and warm spice accents.','Cocchi Storico Vermouth di Torino'],
['Vanilla','Vermouth','Vanilla is a prominent aromatic accent.','Carpano Antica Formula'],
['Bitter / Americano','Vermouth','Pronounced bitter character, sometimes from an added bitter preparation.','Punt e Mes'],
['Sweet white','Vermouth','Pale, sweet vermouth with floral and herbal notes.','Cinzano Bianco'],
['Dry','Vermouth','Dry, herbal and citrus-led vermouth with low sweetness.','Noilly Prat Original Dry'],
['Extra dry','Vermouth','Very dry profile.','Dolin Dry'],
['Rosé','Vermouth','Pink vermouth with floral and fruit accents.','Martini Rosato'],
['Specialty wine','Vermouth','A named wine such as Marsala or Barolo shapes the blend.','Historical Marsala and Barolo variants'],
['Chinato','Aromatized wine','Cinchona-accented wine; distinct from spirit-based China.','Barolo Chinato'],
['Botanical extract','Preparations','Concentrated extract for blending.','Historical extracts'],
['Syrup','Preparations','Sweetening preparation used in blending.','Sugar syrup'],
['Vermouth (unspecified)','Vermouth','Vermouth with no established narrower sensory style.',''],
['Aromatized wine','Aromatized wine','Wine flavored with botanicals or other historical aromatics.',''],
['Elixir','Elixirs','Historical botanical elixir. Ingredients and strength vary by formula.',''],
['Bitters','Bitters','Historical bitter preparation. Consult the formula for its ingredients and strength.',''],
['Chinato vermouth','Vermouth','Cinchona-accented vermouth with a wine base.',''],
['Herbal vermouth','Vermouth','Wormwood and other herbs form the main botanical profile.',''],
['Aromatic vermouth','Vermouth','Warm spices and aromatic herbs shape the blend.',''],
['Citrus vermouth','Vermouth','Citrus peel is prominent in the botanical blend.',''],
['Sparkling vermouth','Vermouth','A carbonated vermouth preparation.',''],
['China elixir','Elixirs','Cinchona-led historical elixir.',''],
['Rabarbaro elixir','Elixirs','Rhubarb-led historical elixir.',''],
['Fernet elixir','Elixirs','Historical elixir explicitly named Fernet.',''],
['Citrus elixir','Elixirs','Citrus-led historical elixir.',''],
['Aromatic elixir','Elixirs','Historical elixir with aromatic spice accents.',''],
['Herbal elixir','Elixirs','Historical elixir with mixed bitter herbs and roots.',''],
['Citrus bitters','Bitters','Historical bitters with prominent citrus peel.',''],
['Herbal bitters','Bitters','Historical bitters with mixed herbs and bitter roots.',''],
['Aromatic bitters','Bitters','Historical bitters with aromatic spice accents.',''],
['Undetermined','Unclassified','Name or reviewed formula provides insufficient style evidence.','']
];
const recipeStyles={cynar:'Carciofo',averna:'Cola',ramazzotti:'Felsina',alpine:'Alpine',cocchi:'Cacao and spice',carpano:'Vanilla'};
function baseStyleFor(r){
 if(explicitHistoricalStyles[r.id])return explicitHistoricalStyles[r.id];
 if(r.style&&guide.some(g=>g[0]===r.style))return r.style;
 const t=r.title.toLowerCase(),cat=r.category.toLowerCase();
 if(/siroppo|sciroppo|syrup/.test(t)&&cat==='preparation')return 'Syrup';
 if(cat==='extract'||/^(tintura|estratto|tincture|extract)\b/.test(t))return 'Botanical extract';
 if(/aperitiv/.test(t)&&cat==='amaro')return 'Aperitivo';
 if(/fernet/.test(t))return 'Fernet';
 if(/felsina/.test(t))return 'Felsina';
 if(/carciof|artichoke/.test(t))return 'Carciofo';
 if(/tartufo|truffle/.test(t))return 'Tartufo';
 if(/rabarbar|rhubarb/.test(t))return 'Rabarbaro';
 if(/g[eé]n[eé]p|g[eé]n[eé]pi/.test(t))return 'Génépy';
 if(/alpin|delle alpi/.test(t))return 'Alpine';
 if(cat==='vermouth'||cat==='aromatized wine'){
  if(/chinato|di china/.test(t))return 'Chinato';
  if(/vaniglia|vanilla/.test(t))return 'Vanilla';
  if(/marsala|barolo|madera|madeira/.test(t))return 'Specialty wine';
  if(/americano|all.amaro|bitter|con estratto d.erbe/.test(t))return 'Bitter / Americano';
  if(/extra.dry/.test(t))return 'Extra dry';
  if(/secco|dry/.test(t))return 'Dry';
  if(/rosso/.test(t))return 'Sweet red';
  if(/bianco dolce|dolce bianco/.test(t))return 'Sweet white';
  if(/rosato|rosé/.test(t))return 'Rosé';
 }
 if(/\bchina\b|chinina|quinine/.test(t)&&cat!=='vermouth')return 'China';
 if(/aromatic/.test(t)&&cat==='amaro')return 'Aromatic';
 if(/arancie amare|amaro italia$/.test(t))return 'Citrus';
 return 'Undetermined';
}
const standoutIds=new Set(['c668-250','c668-251','s9','sala-113-23','sala-127-40','sala-209-46','sala-211-47','c610-116']);
function styleFor(r){
 if(typeof classificationAudit!=='undefined' && classificationAudit[r.id]?.style)return classificationAudit[r.id].style;
 if(typeof catalogStyleAssignments!=='undefined' && catalogStyleAssignments[r.id])return catalogStyleAssignments[r.id];
 const base=baseStyleFor(r);
 if(base!=='Undetermined')return base;
 const cat=r.category.toLowerCase();
 if(cat==='vermouth')return 'Vermouth (unspecified)';
 if(cat==='aromatized wine')return 'Aromatized wine';
 if(cat==='preparation')return 'Botanical extract';
 const ingredients=(detailFor(r)?.ingredients||[]).join(' ').toLowerCase();
 if(/artichoke|carciof/.test(ingredients))return 'Carciofo';
 if(/rhubarb|rabarbar/.test(ingredients))return 'Rabarbaro';
 if(/truffle|tartufo/.test(ingredients))return 'Tartufo';
 if(/juniper/.test(ingredients)&&/pine|alpine|mountain/.test(ingredients))return 'Alpine';
 if(/cinchona/.test(ingredients)&&!/wormwood|gentian/.test(ingredients))return 'China';
 if(/orange peel|lemon peel/.test(ingredients)&&!/cinnamon|clove|nutmeg|vanilla|cacao/.test(ingredients))return 'Citrus';
 if(/cinnamon|clove|nutmeg|coriander|vanilla|cardamom/.test(ingredients))return 'Aromatic';
 if(/wormwood|gentian|angelica|herb|herbal/.test(ingredients))return 'Kräuterlikör';
 return 'Undetermined';
}
function isStandout(r){return !!r.anchor||standoutIds.has(r.id)}
function renderStyleGuide(){renderStyleDirectory();addTaxonomyFilters();showStyle('Carciofo')}
// Each entry is independently mapped from its own documented formula. Compound extracts are not expanded into speculative ingredients.
const historicFormulas={
 common:{id:'c573-16',name:'Amaro comune',page:'scan 583',note:'General citrus-spice amaro comparison; no stated finished volume. Printed quantities.',rows:{'Quassia wood':'50 g','Coriander seeds':'60 g','Cinnamon chips':'20 g (Ceylon)','Star anise':'20 g','Lemon peel':'5 lemons','Bitter orange peel':'10 oranges','60% spirit':'10 L','White sugar':'2 kg','Filtered water':'0.5 L syrup + 1 L coloring decoction','Fernambuco coloring wood':'100 g (historical)'}},
 alpine:{id:'c610-116',name:'Amaro di erbe alpine',page:'scan 620',note:'20 L finished at 30% alcohol (printed); 375 ml proportional finished quantities in parentheses. Extraction formula is a separate stock, so its botanicals cannot be scaled directly by finished yield.',compound:true,rows:{'Wormwood':'90 g in extract','Anise':'80 g in extract','Calamus':'80 g in extract','Orange peel (unspecified)':'60 g in extract','Sage':'60 g in extract','Peppermint':'50 g in extract','Juniper berries':'50 g in extract','Angelica root':'40 g in extract','Lavender flowers':'40 g in extract','Clove':'30 g in extract','Saffron':'5 g in extract','90% spirit':'1 L for extract; 5.8 L in finish (108.75 ml)','Filtered water':'1 L for extract; 12 L in finish (225 ml)','Botanical extract':'1.2 L (22.5 ml)','White sugar':'2 kg (37.5 g)'}},
 italia:{id:'sala-113-23',name:'Amaro Italia',page:'110–111',note:'Citrus and honey comparison. Final yield not stated; original quantities.',rows:{'Bitter orange peel':'500 g','Fresh orange zest (type unspecified)':'20 oranges (yellow outer peel only)','Lemon peel':'20 lemons','Calamus':'25 g','Coriander seeds':'25 g','Cascarilla':'25 g','Ambrette seeds':'25 g','Angelica seed':'25 g','Spirit (strength unspecified)':'24 L','Filtered water':'30 L','Honey':'2 kg','Saffron':'Coloring, quantity unspecified'}},
 felsina:{id:'sala-99-4',name:'Amaro Felsina',page:'97',note:'Named Felsina style; final yield unstated. Contains historical unsuitable ingredients; reference only.',compound:true,rows:{'Calamus':'125 g','Cinchona':'250 g','Theriac':'250 g','Quassia wood':'200 g','Tamarind extract':'500 g','Sweet orange peel':'250 g','Spirit (strength unspecified)':'20 L','Filtered water':'30 L','Havana sugar':'15 kg','Brown coloring':'Quantity unspecified'}},
 garibaldi:{id:'sala-127-40',name:'Amaro Garibaldi',page:'125–126',note:'A warm-spice comparison, with historical ingredients; original quantities. Final yield unstated.',rows:{'Rhubarb root':'50 g','Elecampane':'10 g','Angelica root':'50 g','Sweet orange peel':'50 g','Lemon peel':'50 g dried','Calamus':'25 g','Cinnamon chips':'25 g','Clove':'25 g','Mace':'25 g','Coriander seeds':'25 g','Spirit (strength unspecified)':'12 L','Filtered water':'20 L','White sugar':'8 kg','Red coloring':'Quantity unspecified'}},
 confort:{id:'sala-114-24',name:'Amaro Confortabile',page:'112',note:'Mint and root comparison; not a direct Alpine equivalent. Printed quantities; finished yield unknown.',rows:{'Gentian root':'20 g','Columbo root':'20 g','Rhubarb root':'20 g','Mint (unspecified)':'100 g','Cardamom (type unspecified)':'25 g','Angelica root':'25 g','Spirit (strength unspecified)':'3 L','Filtered water':'6 L','White sugar':'3 kg','Caramel coloring':'Quantity unspecified'}},
 torino2:{id:'sala-209-46',name:'Vermouth di Torino II',page:'207–209',note:'Separate bitter and aromatic infusions; total yield and actual dose are unspecified. Printed quantities of the formula and stocks.',compound:true,rows:{'Nutmeg':'10 g','Cinchona':'25 g','Wormwood':'50 g + 50 g of second named kind','Calamus':'25 g','Blessed thistle':'25 g','Centaury':'25 g','Elecampane':'10 g','Gentian root':'10 g','Angelica root':'50 g','Tonka':'10 g','Coriander seeds':'30 g','Cinnamon chips':'25 g','Dittany':'25 g','Clary sage':'50 g','Basil':'50 g','Orris':'25 g','Raisins':'200 g','Lemon balm':'50 g','Marshmallow flowers':'50 g','Marjoram':'50 g','Spirit (strength unspecified)':'3 L + 3 L infusions; 4 L base','Filtered water':'1 L + 1 L infusions; 30 L base','Sweet white wine':'60 L','White sugar':'1 kg','Glucose':'4 kg'}},
 torino3:{id:'sala-211-47',name:'Vermouth di Torino III',page:'209–210',note:'Vanilla within the mixed aromatic extract. Final dose and volume unspecified; printed quantities.',compound:true,rows:{'Cretan dittany':'240 g','Sage':'200 g','Marjoram':'100 g','Greek beans':'200 g (historical identity uncertain)','Saffron':'40 g','Small cardamom':'150 g','Coriander seeds':'200 g','Vanilla':'150 g','Yarrow':'200 g','Wormwood':'100 g each of three kinds','Cinchona':'100 g','Bitter orange peel':'50 g','Gentian root':'25 g','Spirit (strength unspecified)':'10 L extract + 6 L base','Filtered water':'2 L extract + 30 L base','Sweet white wine':'60 L base','White wine (sweetness unspecified)':'10 L for second extraction','White sugar':'2 kg','Glucose':'4 kg'}},
 vanillaC:{id:'c668-250',name:'Vermouth alla vaniglia I',page:'668',note:'Nominal 100 L batch; proportional amounts shown in parentheses. Finished volume may differ. Ordinary vermouth and extract are compounds.',compound:true,rows:{'Ordinary vermouth':'84 L (315 ml)','Vanilla tincture':'1.5 L (5.625 ml)','95% spirit':'1.5 L (5.625 ml) plus 10 L for stock','White sugar':'8 kg (30 g)','Filtered water':'8 L (30 ml)','Vermouth extract':'0.5 L (1.875 ml)','Vanilla':'1 kg per 10 L tincture stock','Historical mineral fining':'150–200 g'}},
 vanillaS:{id:'s9',name:'Vermouth alla Vaniglia',page:'95',note:'Nominal 100 L batch; proportional amounts shown in parentheses. Ordinary vermouth and extract are compounds.',compound:true,rows:{'Ordinary vermouth':'84 L (315 ml)','Vanilla tincture':'1.5 L (5.625 ml)','95% spirit':'1.5 L (5.625 ml) plus 10 L for stock','White sugar':'8 kg (30 g)','Filtered water':'8 L (30 ml)','Vermouth extract':'0.5 L (1.875 ml)','Vanilla':'1 kg per 10 L tincture stock'}}
};
historicFormulas.felsinaC={id:'c576-24',name:'Amaro Felsina',page:'576 (scan 586)',note:'Exact named parallel to Sala. The sugar figure is unclear in the scan text; original quantities, no stated finished yield.',compound:true,rows:{'Sweet orange peel':'20 g','Bitter orange peel':'10 g','Quassia wood':'20 g','Cinchona':'25 g','Calamus':'15 g','Tamarind extract':'50 g','90% spirit':'2 L','Filtered water':'3 L','White sugar':'Unclear in scan text'}};
historicFormulas.oliviero={id:'c655-208',name:'Vermouth I (Oliviero)',page:'655 (scan 665)',note:'A classic white-wine maceration, included as a general vermouth comparison, not a Cocchi reproduction. Printed batch uses 100 L wine; added sugar and finished yield are not specified. OCR infusion duration requires scan verification. Reference only.',rows:{'Coriander seeds':'500 g','Bitter orange peel':'250 g','Orris (powdered)':'250 g','Elderflowers':'250 g','Red cinchona':'150 g','Calamus':'150 g','Wormwood':'125 g','Blessed thistle':'125 g','Elecampane':'125 g','Lesser centaury':'125 g','Germander':'125 g','Cassia cinnamon':'120 g','Angelica root':'60 g','Galangal':'50 g','Nutmeg':'50 g','Clove':'50 g','White wine':'100 L','White sugar':'Not specified','Roasted bitter almond peel tincture':'Optional 2 L','Cognac':'Optional 3 L'}};
historicFormulas.montelupone={name:'Artichoke liqueur',source:'Carciofo di Montelupone',url:'https://www.carciofodimontelupone.it/en/ricette/liquore-al-carciofo/',note:'Contemporary artichoke liqueur, described by its publisher as a Cynar reinterpretation. Original batch quantities; finished yield not specified. The recipe uses fresh artichoke leaves, not dried leaves. Not a proprietary Cynar formula.',rows:{'Artichoke leaf':'Fresh, from 3 artichokes','95% spirit':'500 ml','White sugar':'600 g','Filtered water':'750 ml'}};
historicFormulas.mura={name:'Artichoke liqueur',source:'Giovanni Mura',url:'https://www.casareccioebello.it/liquore-al-carciofo/',note:'Contemporary artichoke, lemon and calamint (mentuccia) liqueur. Original batch quantities; finished yield and alcohol strength are not specified. Uses fresh artichoke leaves and stem peel. Not a proprietary Cynar formula.',rows:{'Artichoke leaf':'Fresh leaves and stem peel from 3–4 artichokes','Lemon peel':'From ½ lemon','Calamint (mentuccia)':'To taste','Spirit (strength unspecified)':'600 ml','Filtered water':'500 ml','White sugar':'400 g'}};
historicFormulas.donnaModerna={name:'Amaro al carciofo',source:'Donna Moderna (2002)',url:'https://ricette.donnamoderna.com/Amaro-al-carciofo',note:'An artichoke-led, unsweetened brandy and white-wine preparation. A separate mixed wine-and-spirit variant, not a proprietary Cynar formula. Source states four months of resting; storage stability has not been verified.',rows:{'Artichoke leaf':'20 leaves','Yarrow':'1 flowering tip','Clove':'2','Brandy':'450 ml','Dry white wine':'450 ml','White sugar':'None listed'}};
const publishedStyleIndex=[
 {key:'montelupone',style:'Carciofo',owner:'cynar',method:'Macerate fresh artichoke leaves in spirit for 30 days. Combine with cooled sugar syrup and leave another 40 days before straining. Publisher specifies refrigeration.'},
 {key:'mura',style:'Carciofo',owner:'cynar',method:'Infuse cleaned artichoke leaves and stem peel with lemon zest and calamint for five days. Filter and combine with cooled syrup.'},
 {key:'donnaModerna',style:'Carciofo',owner:'cynar',method:'Macerate botanicals in brandy for two days, add dry white wine and continue for two days, then filter. Published reference only.'}
];
const comparisonMap={cynar:['montelupone','mura','donnaModerna'],averna:[],ramazzotti:['felsinaC','felsina'],alpine:['alpine'],cocchi:[],carpano:['vanillaC','vanillaS','torino3']};
function renderHistoricalComparisons(recipes){
 const el=document.getElementById('recipeList'),h=safeHTML;
 const ordered=[...recipes].sort((a,b)=>guide.findIndex(g=>g[0]===recipeStyles[a.id])-guide.findIndex(g=>g[0]===recipeStyles[b.id]));
 let lastGroup='';
 el.innerHTML=ordered.map(x=>{
 const fs=comparisonMap[x.id].map(k=>historicFormulas[k]||null).filter(Boolean),orig=Object.fromEntries(x.rows.map(row=>[row[0],row[1]]));
 const keys=[...new Set([...Object.keys(orig),...fs.flatMap(f=>Object.keys(f?.rows||{}))])];
 const profile=classifyHome(x);const groupKey=profile.family+' · '+profile.group;const groupHeading=groupKey===lastGroup?'':'<h3 class="recipe-group-heading">'+h(groupKey)+'</h3>';lastGroup=groupKey;
 const header=fs.map(f=>{const rec=historicalCatalog.find(r=>r.id===f.id);const author=f.source||rec?.book||'Historical source';const source=f.url||rec?.url;const info=rec?'':'<div><small>Contemporary recipe</small></div>';return '<th>'+h(author)+'<div>'+h(f.name)+'</div>'+info+'<a href="'+h(source)+'" target="_blank" rel="noopener">'+(f.page?'Original, '+h(f.page):'View original recipe')+'</a>'+(rec?'<button class="read-recipe" data-compare-read="'+h(f.id)+'">Read formula</button>':'')+'</th>'}).join('');
 return groupHeading+'<article class="recipe" id="'+h(x.id)+'"><div class="recipe-header"><div><h3>'+h(x.name)+'</h3><p>'+styleLink(profile.style)+' · '+h(x.flavor)+'</p></div><div class="recipe-meta"><strong>'+h(x.abv)+' alcohol</strong>375 ml original</div></div><div class="table-wrap"><table class="comparison-table"><thead><tr><th>Ingredient</th><th>Our original (375 ml)</th>'+header+'</tr></thead><tbody>'+keys.map(k=>'<tr><td>'+h(k)+'</td><td>'+h(orig[k]??'—')+'</td>'+fs.map(f=>'<td'+(!f?' class="pending"':'')+'>'+h(f?(f.rows[k]??'—'):'Pending')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><div class="recipe-note">'+fs.map(f=>'<p><strong>'+h(f.source||historicalCatalog.find(r=>r.id===f.id)?.book||'Source')+'</strong> '+h(f.note)+'</p>').join('')+(x.id==='cynar'?'<p>No comparable artichoke formula has been verified in the three historical books. The three published artichoke recipes above are contemporary comparisons. One is a mixed wine-and-spirit variant.</p>':'')+(x.id==='averna'?'<div class="related-matches"><h4>Historical Averna-like formulas</h4><p>Averna’s exact formula is proprietary. The following are partial comparisons based on documented citrus, sweetness, spice, caramel or licorice.</p><ul>'+['sala-100-6','c582-38','c576-23','sala-125-37','c574-19','c595-69'].map(id=>{const rec=historicalCatalog.find(r=>r.id===id),m=relatedStyleMatches(rec).find(m=>m.style==='Cola');return '<li><button class="text-action" data-open-historical="'+h(id)+'">'+h(rec.title)+'</button> '+h(rec.book)+' · '+h(m.reason)+'</li>'}).join('')+'</ul><p><button type="button" class="print" data-browse-style="Cola">Browse all related Cola references</button></p></div>':fs.length?'':'<p>No same-style comparison has been verified yet.</p>')+'<p class="note-status">A dash means the ingredient is not separately listed; a compound ingredient may contain additional components. Different spirits and sugars are shown on their own rows.</p><p class="note-status">Reference quantities may contain unsuitable botanicals. Use only the separately labeled home recipes for experiments.</p></div>'+homePanel(x)+'</article>'
 }).join('');
 el.querySelectorAll('[data-compare-read]').forEach(b=>b.addEventListener('click',()=>openRecipe(b.dataset.compareRead)));
}
function renderExperiments(recipes,strucchi,sala){
 const h=safeHTML;
 document.getElementById('experimentList').innerHTML=recipes.slice().sort((a,b)=>guide.findIndex(g=>g[0]===recipeStyles[a.id])-guide.findIndex(g=>g[0]===recipeStyles[b.id])).map(x=>'<article class="panel" style="margin:12px 0"><h3>'+h(x.name)+'</h3><p>'+styleLink(recipeStyles[x.id])+' · '+h(guideFamily(recipeStyles[x.id]))+'</p><p>'+h(x.note)+'</p><p><strong>Earlier Castoldi-inspired ideas</strong> '+h(x.rows.filter(r=>r.length>2).map(r=>r[0]+' '+r[2]).join(' · ')||'None')+'</p>'+(x.id==='cocchi'||x.id==='carpano'?'<p><strong>Earlier Strucchi-inspired ideas</strong> '+h(Object.entries(strucchi).filter(([k])=>x.rows.some(r=>r[0]===k)).map(([k,v])=>k+' '+v).join(' · '))+'</p>':'')+'<p><strong>Earlier Sala-inspired ideas</strong> '+h(Object.entries(sala[x.id]||{}).map(([k,v])=>k+' '+v).join(' · '))+'</p><p class="note-status">Untested ideas from previous iterations. Evaluate individually against the original recipe.</p></article>').join('')+'<p>Complete separate preparations and standout adaptations remain in <a href="#discoveries">Historical recipe discoveries</a>.</p>';
}

function recipeEvidence(r){return [r.title,r.english,...(detailFor(r)?.ingredients||[])].join(' ').toLowerCase()}
function methodFor(r){const m=[r.method,detailFor(r)?.method||''].join(' ').toLowerCase();return m+(detailFor(r)?.method.match(/(macerate|infuse).*? in (sweet |dry |white |red )*wine/i)?' wine infusion':'')+(m.includes('macerate')?' maceration':'')+(m.includes('blend')?' blending':'')}
function wineFor(r){const m=recipeEvidence(r);if(/marsala/.test(m))return 'marsala';if(/barolo/.test(m))return 'barolo';if(/white wine/.test(m))return 'white wine';if(/red wine/.test(m))return 'red wine';return 'undetermined'}
