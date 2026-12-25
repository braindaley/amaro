// Canonical historical recipe model. Source transcription and modern adaptations remain separate.
const ingredient=(name,quantity='',unit='',note='',componentId='')=>({name,quantity,unit,note,componentId});
const stage=(name,ingredients,steps)=>({name,ingredients,steps});
const I=ingredient,S=stage;
const ordinary=(q)=>I('Ordinary vermouth',q,'L','','s1');
const extract=(q)=>I('Vermouth extract',q,'L','Proprietary proportions not published','s2');
const spirit=(q)=>I('Alcohol, 95°',q,'L');
const sugar=(q)=>I('Sugar (pilé)',q,'kg');
const water=(q)=>I('Water',q,'L');
const coloring=()=>[I('Cochineal red','','','Quantity not stated'),I('Caramel','','','Quantity not stated')];
const baseNote='The ordinary vermouth and/or vermouth extract is a required preparation. Strucchi does not disclose the botanical proportions of his proprietary extract.';
const reviewedRecipes={
 s1:{yield:'50,000 L (500 hL; worked production example)',alcohol:'15.5% target',status:'Source limitation',note:'The printed example calculates a deficit of 1,269 L of absolute alcohol, but the wine, syrup and extract already sum to the target volume. The resulting spirit volume is unclear in the EPUB transcription. No volume correction or extract proportions are supplied here.',stages:[
 S('Wine blend',[I('Sweet Canelli Moscato','30','parts'),I('Sweet Sardinian wine','10','parts'),I('Dry Romagna wine','20','parts'),I('Dry Puglia wine','40','parts')],['Combine the wines in the stated proportions. The example blend is 14.3% alcohol, with 60 parts per thousand glucose and 5.5 parts per thousand total acidity.']),
 S('Sweetening and fortification',[I('Wine blend','41,688','L'),sugar('4,500'),water('4,500'),I('Vermouth extract at 52°','1,000','L','Proprietary recipe','s2'),I('Alcohol, 95°','','','Amount to be calculated; source example is inconsistent')],['The example aims for 6° Baumé from a wine blend at 2° Baumé. Dissolve 9 kg sugar in 9 L water per hectolitre; the full batch yields approximately 7,312 L syrup.','The source lists wine, syrup and extract and calculates the absolute alcohol deficit against 15.5% alcohol. The printed quantities require reconciliation before practical use.']),
 S('Finishing',[I('Clarifying agents','','','Historical alternatives: tannin and gelatin, isinglass, or mineral fining agents')],['The book describes mixing, clarification, racking and natural ageing, followed by filtration. Historical filtering materials included asbestos; do not reproduce them.','The source describes clarification taking roughly 15–20 days; after successive clarification, rack clear wine and age before final filtration.'])]},
 s2:{status:'Source limitation',note:'The author explicitly declines to publish proprietary recipes or proportions (chapter on extracts). Botanical selection and ratios cannot be reconstructed as an authentic Strucchi formula.',stages:[S('Extract preparation',[I('Botanicals','','','Selection and proportions undisclosed'),I('Wine and/or alcohol','','','According to extraction method')],['The author describes extraction methods and emphasizes a balanced selection of botanicals. Exact composition and doses are not disclosed.'])]},
 s3:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' The variable tincture dose produces a nominal batch total rather than an exact volume.',stages:[
 S('Cinchona tincture',[I('Crushed Calisaya cinchona bark','3','kg'),spirit('25')],['The source records a cold infusion of Calisaya bark for about 15 days.']),
 S('Finished vermouth',[I('Cinchona tincture','2–2.5','L'),sugar('5'),water('5'),extract('0.5'),ordinary('89'),...coloring()],['The source dissolves the sugar in water to obtain 8 L syrup, then combines the tincture, syrup, extract and ordinary vermouth.','Color with cochineal red and caramel as recorded; amounts are unspecified.'])]},
 s4:{yield:'100 L (stated)',status:'Source limitation',note:baseNote,stages:[S('Finished vermouth',[ordinary('90'),I('Old Barolo wine','8','L'),sugar('4'),extract('0.5'),spirit('1')],['The book lists these ingredients as a blending formula yielding 100 L; no separate mixing sequence or resting time is specified.'])]},
 s5:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' The chosen bitter liqueur is unspecified; the book deliberately permits different bitters.',stages:[S('Finished vermouth',[I('Selected bitter liqueur','5–10','L'),sugar('5'),ordinary('5'),extract('1'),I('Ordinary vermouth','','','Remainder to make 100 L','s1'),...coloring()],['The table specifies sugar dissolved in 5 L vermouth, 1 L extract and the selected bitter.','Add ordinary vermouth to make 100 L, and color with cochineal and caramel.'])]},
 s6:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' Historical Garus contains tonka bean; this is an archival transcription, not a recommended beverage recipe.',stages:[
 S('Garus stock (100 L, historical record)',[I('Mace','50','g'),I('Ceylon cinnamon','250','g'),I('Tonka beans','100','g','Historical ingredient; not for modern consumption'),I('Aquila saffron threads','50','g'),spirit('25'),sugar('50'),water('44')],['The book records a cold infusion of the botanicals in alcohol, decanted after 15 days.','The sugar and water are combined with the alcoholic infusion; the printed stock yield is 100 L, followed by filtration.']),
 S('Finished vermouth',[I('Garus stock','10','L'),ordinary('90')],['The historical blend is 10 parts Garus stock to 90 parts ordinary vermouth.'])]},
 s7:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' Selection and quantities of herbs, wine and spirit for the bitter herbal stock are not stated.',stages:[S('Bitter herbal extract',[I('Bitter herbs','','','Selection and amounts not stated'),I('White wine'),I('Alcohol')],['The source describes a warm infusion of herbs with white wine and alcohol; it supplies no temperatures, timing or proportions.']),
 S('Finished vermouth',[I('Bitter herbal infusion','5–10','L'),extract('1'),I('Ordinary vermouth','','','Remainder to make 100 L','s1')],['The book combines the herbal infusion and vermouth extract with sufficient ordinary vermouth to reach 100 L.'])]},
 s8:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' The 1907 table specifies 81 L Marsala; this is not the later Castoldi variant.',stages:[S('Finished vermouth',[sugar('10'),water('10'),extract('3'),I('Marsala wine','81','L')],['Dissolve the sugar in the water. Combine with the vermouth extract and Marsala wine.','The source specifies clarification and filtration as for ordinary vermouth.'])]},
 s9:{yield:'100 L (stated)',status:'Source limitation',note:baseNote+' The listed final blend totals 100.5 L before clarification. The stated 100 L is preserved without silent adjustment.',stages:[
 S('Vanilla tincture',[I('Bourbon vanilla, cut into pieces','1','kg'),spirit('10')],['The historical source specifies a cold infusion lasting 15 days.']),
 S('Sugar syrup',[sugar('8'),water('8')],['Dissolve the sugar in water; the stated syrup yield is 13 L.']),
 S('Finished vermouth',[I('Sugar syrup','13','L','','s11'),I('Vanilla tincture','1.5','L','','s10'),spirit('1.5'),extract('0.5'),ordinary('84'),I('Terra di Lebrija','150–200','g','Historical mineral clarifying agent')],['Combine the syrup, tincture, spirit, extract and ordinary vermouth in the stated quantities.','The source specifies mineral clarification and filtration after several days.'])]},
 s10:{status:'Complete as printed',stages:[S('Vanilla tincture',[I('Bourbon vanilla, cut into pieces','1','kg'),spirit('10')],['The source describes cold infusion for 15 days.'])],note:'Final recovered tincture volume is not stated.'},
 s11:{yield:'13 L (stated)',status:'Complete as printed',stages:[S('Sugar syrup',[sugar('8'),water('8')],['Dissolve the sugar in water to obtain the stated 13 L of syrup.'])]}
};
function legacyIngredient(value){
 const text=String(value), i=text.indexOf(':');
 return i>0 ? {...ingredient(text.slice(0,i).trim(),text.slice(i+1).trim()),original:text}: {...ingredient(text),original:text};
}
function recipeModel(r){
 const d=detailFor(r)||{},p=catalogPath(r);
 const reviewed=reviewedRecipes[r.id];
 return {id:r.id,name:r.title,translation:r.english,type:p.type,group:p.group,style:p.style,source:{author:r.book,year:r.year,page:r.page,url:r.url},status:'Pending source review',alcohol:historicalABV[r.id],stages:[stage('Preparation',(d.ingredients||[]).map(legacyIngredient),d.method?[d.method]:[])],...reviewed};
}
function ingredientText(i){return i.original||[i.name,[i.quantity,i.unit].filter(Boolean).join(' ')].filter(Boolean).join(': ')+(i.note?' ('+i.note+')':'')}
// Reader-facing copy: research metadata stays in the catalog data, not the recipe.
function readerRecipeText(value){
 return String(value||'')
  .replace(/(?:Verified|Checked|Visually checked) against (?:the )?(?:printed page image in the |printed page image of the |)supplied EPUB(?: scan| page image)?\.?/gi,'')
  .replace(/Historical (?:research |industrial |source )?reference only(?:; (?:no (?:practical safety assessment or home adaptation|home-scale safety or dosing assessment|home-scale conversion or safety claim is made)|not a (?:modern food-safe formulation|home-use formula)))?\./gi,'')
  .replace(/Historical documentation, not a tested modern beverage recipe\./gi,'')
  .replace(/(?:^|\s)Reference only\./gi,' ')
  .replace(/Unqualified figures are transcribed as printed\./gi,'Units are not specified for all quantities.')
  .replace(/Unlabeled botanical quantities retain the printed figures\./gi,'Units are not specified for some botanical quantities.')
  .replace(/The named extract has not been independently identified as an exact stock formula in the current catalog\./gi,'The composition of the named extract is uncertain.')
  .replace(/The earlier readings are retained as provisional, not independently confirmed\./gi,'')
  .replace(/The earlier table and raw OCR disagree on the Pontic wormwood quantity\. The earlier table is retained provisionally\./gi,'The quantity of Pontic wormwood is uncertain.')
  .replace(/The earlier table reads wine spirit at 36° while the raw OCR reads 86°\. The original degree and some botanical amounts require image confirmation\./gi,'The source is unclear: the spirit may be 36° or 86°, and some botanical quantities are uncertain.')
  .replace(/Several numerals in the raw OCR are garbled\. The earlier structured quantities are preserved provisionally\./gi,'Some botanical quantities are uncertain.')
  .replace(/The raw OCR conflicts with the structured numeric table \(notably the gentian, elecampane and nutmeg rows\)\./gi,'Gentian, elecampane and nutmeg quantities are uncertain.')
  .replace(/The earlier table is retained provisionally\./gi,'')
  .replace(/The EPUB lacks a page image for p\. 604; these amounts are readings of its low-confidence OCR, not independently confirmed against the scan\./gi,'The quantities on page 604 are uncertain.')
  .replace(/Some quantities in the scan are unclear, so the complete finishing formula remains under review\./gi,'Some finishing quantities are uncertain.')
  .replace(/The remaining volumes must be checked in the original\./gi,'The remaining volumes are not available.')
  .replace(/The resulting spirit volume is unclear in the EPUB transcription\./gi,'The resulting spirit volume is uncertain.')
  .replace(/Some quantities in the scan are unclear/gi,'Some quantities are uncertain')
  .replace(/The extraction spirit strength and method for the stock are not supplied\. The finishing proportions are explicitly imported from Amaro Spagnuolo I on p\. 616, not from a similarly named formula\./gi,'The extract strength and preparation method are unspecified. The finishing proportions come from Amaro Spagnuolo I (p. 616).')
  .replace(/The printed quantities are preserved without correction\./gi,'')
  .replace(/The author gives a nominal 10 L at 42%, retained here as an archival claim\./gi,'The stated yield is 10 L at 42% alcohol.')
  .replace(/; the published quantity and strength are retained, not recalculated\./gi,'.')
  .replace(/; the source quantities are retained, not recalculated\./gi,'.')
  .replace(/Dissolving the sugar in the finishing water is an editorial explanation of the stated blend, not an additional ingredient\./gi,'Dissolve the sugar in the finishing water.')
  .replace(/Dissolving the sugar in the finishing water is an editorial explanation\./gi,'Dissolve the sugar in the finishing water.')
  .replace(/\(digitized table; raw OCR differs\)/gi,'(quantity uncertain)')
  .replace(/\(OCR dash\)/gi,'(uncertain reading)')
  .replace(/\(OCR\)/gi,'(uncertain reading)')
  .replace(/OCR reads/gi,'the quantity appears to be')
  .replace(/\s{2,}/g,' ').trim();
}
function recipeJsonLd(m){
 const home=m.kind==='home';
 const source=home?{author:{'@type':'Organization',name:'Amaro & Vermouth Research Notebook'},isBasedOn:m.refs.filter(f=>f.rec).map(f=>({'@type':'CreativeWork',name:f.rec.book+' · '+f.rec.title,url:f.rec.url}))}:{author:{'@type':'Person',name:m.source.author},isBasedOn:{'@type':'Book',name:sources.find(b=>b.id===m.source.author.toLowerCase())?.title||m.source.author,url:m.source.url}};
 return {'@context':'https://schema.org','@type':'Recipe',name:m.name,description:[home?m.description:m.translation,home?m.status:'Historical formula',home?m.note:readerRecipeText(m.note)].filter(Boolean).join('. '),recipeCategory:[m.type,m.group,catalogStyleName(m.style)].join(' / '),...source,...(m.yield?{recipeYield:m.yield}:{}),recipeIngredient:m.stages.flatMap(s=>s.ingredients.map(i=>home?ingredientText(i):readerRecipeText(ingredientText(i)))),recipeInstructions:m.stages.filter(s=>s.steps.length).map(s=>({'@type':'HowToSection',name:s.name,itemListElement:s.steps.map((t,i)=>({'@type':'HowToStep',position:i+1,text:home?t:readerRecipeText(t)}))}))};
}
function clearRecipeJsonLd(){document.getElementById('historical-recipe-jsonld')?.remove()}
function setRecipeJsonLd(m){clearRecipeJsonLd();const el=document.createElement('script');el.id='historical-recipe-jsonld';el.type='application/ld+json';el.textContent=JSON.stringify(recipeJsonLd(m));document.head.append(el)}
function recipeFactsHTML(fields){
 const h=safeHTML;
 return '<dl class="recipe-detail-facts">'+fields.filter(([k,v])=>v!==undefined&&v!==null&&v!=='').map(([k,v])=>'<div'+(k==='Storage'?' class="recipe-fact-wide"':'')+'><dt>'+h(k)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl>';
}
function recipeBodyHTML(m){
 const h=safeHTML, note=readerRecipeText(m.note), facts=[['Original yield',m.yield],['Alcohol',m.alcohol]].filter(([k,v])=>v);
 return (facts.length?recipeFactsHTML(facts):'')+
 m.stages.map(s=>{
  const steps=s.steps.map(readerRecipeText).filter(Boolean);
  return (m.stages.length>1?'<h2>'+h(s.name)+'</h2>':'')+(s.ingredients.length?'<'+(m.stages.length>1?'h3':'h2')+'>Ingredients</'+(m.stages.length>1?'h3':'h2')+'><ul class="record-ingredients">'+s.ingredients.map(x=>'<li>'+h(readerRecipeText(ingredientText(x)))+(x.componentId?' <a class="recipe-component" href="#historical/'+h(x.componentId)+'">Preparation</a>':'')+'</li>').join('')+'</ul>':'')+
  '<'+(m.stages.length>1?'h3':'h2')+'>Instructions</'+(m.stages.length>1?'h3':'h2')+'>'+(steps.length?'<ol class="record-steps">'+steps.map(x=>'<li>'+h(x)+'</li>').join('')+'</ol>':'<p>Instructions are not available.</p>');
 }).join('')+
 (note?'<h2>Recipe notes</h2><p>'+h(note)+'</p>':'')+(m.status==='Pending source review'?'<p class="note-status">Historical summary; some quantities or steps may be incomplete.</p>':'')+(m.status==='Needs correction'&&!note?'<p class="note-status">Some quantities or instructions are uncertain.</p>':'');
}
function setupRecipeProgress(){
 const h=safeHTML,section=document.createElement('section');section.id='recipe-review-progress';section.className='section';
 const books=[...new Set(catalogCore.map(r=>r.book))];const totals=books.map(book=>{const items=catalogCore.filter(r=>r.book===book),models=items.map(recipeModel);return {book,total:items.length,complete:models.filter(m=>m.status==='Complete as printed').length,limited:models.filter(m=>m.status==='Source limitation').length,correction:models.filter(m=>m.status==='Needs correction').length,pending:models.filter(m=>m.status==='Pending source review').length}});
 const sum=k=>totals.reduce((n,r)=>n+r[k],0);
 section.innerHTML='<h2>Historical recipe transcription</h2><p>'+ (sum('complete')+sum('limited')+sum('correction'))+' of '+catalogCore.length+' core formulas have a structured review. '+sum('pending')+' awaiting full review. Supporting preparations are tracked separately from finished beverages.</p><div class="table-wrap"><table><thead><tr><th>Book</th><th>Recipes</th><th>Complete as printed</th><th>Source limitation</th><th>Needs correction</th><th>Pending review</th></tr></thead><tbody>'+totals.map(t=>'<tr><td>'+h(t.book)+'</td><td>'+t.total+'</td><td>'+t.complete+'</td><td>'+t.limited+'</td><td>'+t.correction+'</td><td>'+t.pending+'</td></tr>').join('')+'</tbody></table></div><p class="note-status">Source limitation means the source was reviewed, but an ingredient, quantity, method or required proprietary preparation is not fully specified. Needs correction flags uncertain readings requiring further checking. Pending means the existing indexed recipe has not yet undergone full transcription review. Complete as printed is an archival status, not a food-safety validation.</p>';
 document.getElementById('sources').before(section);
}
