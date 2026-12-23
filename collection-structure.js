// Record purpose is independent of a finished beverage's sensory style.
// Preserve original titles, source IDs, formula quantities and historical attribution.
guide.splice(guide.length-1,0,
 ['Blending or extraction method','Preparations','Production directions without a standalone botanical stock formula.',''],
 ['Tea liqueur','Other related liqueurs','Tea-led sweetened historical spirit preparation.','']);
Object.assign(styleProfiles,{
 'Blending or extraction method':['Preparations','Production method','Not applicable','Not applicable','Not applicable'],
 'Tea liqueur':['Other related liqueurs','Tea and spirit','Varies','Sweetened','Varies']
});
function updateRecordClassification(id,style,category,kind,basis){
 const rec=historicalCatalog.find(r=>r.id===id); if(!rec)throw Error('Unknown catalog ID '+id);
 rec.sourceCategory??=rec.category;rec.category=category;
 Object.assign(classificationAudit[id],{style,category,kind,basis});
}
updateRecordClassification('c612-123','Citrus','Amaro','Finished formula + extract','Printed finishing step specifies the prepared extract, additional spirit and syrup; orange peel predominates in the stock.');
updateRecordClassification('c635-195','Aromatic','Amaro','Historical formula','Finishing blend of two named extracts, spirit, syrup and water; aromatic profile provisional because both stock compositions are required.');
updateRecordClassification('sala-98-3','Tea liqueur','Other liqueur','Historical formula','The source title calls it an extract, but the procedure finishes a sweetened tea-and-rum blend with water and spirit. Classified separately from amaro.');
updateRecordClassification('sala-102-9','Herbal bitters','Bitters','Historical formula','The source title calls it an herbal extract, but the method finishes a diluted, sweetened botanical blend with wine and spirit. Herbal bitters is the provisional profile.');
updateRecordClassification('s2','Blending or extraction method','Preparation','Supporting method','Strucchi discusses extraction methods but explicitly withholds the botanical proportions.');
updateRecordClassification('sala-216-51','Blending or extraction method','Preparation','Supporting method','Instructions for combining existing finished vermouths, not a botanical extract.');
function recordKind(rec){return classificationAudit[rec.id]?.kind||'Historical formula'}
function isSupporting(rec){return ['Supporting preparation','Supporting method'].includes(recordKind(rec))}
function isFinishedFormula(rec){return ['Historical formula','Finished formula + extract'].includes(recordKind(rec))}
function catalogScopeMatches(rec,scope){return !scope||(scope==='finished'&&isFinishedFormula(rec))||(scope==='support'&&isSupporting(rec))||(scope==='discussion'&&recordKind(rec)==='Historical discussion (no formula)')}
function prepPurpose(rec){
 if(recordKind(rec)==='Supporting method')return 'Production methods';
 if(styleFor(rec)==='Syrup')return 'Shared sweetening preparations';
 if(rec.id==='sala-103-10'||rec.id==='s10'||/[vw]ermouth/i.test(rec.title))return 'Vermouth components';
 if(/^(elixir|elisir)/i.test(rec.title))return 'Elixir components';
 if(/^(gocce|bitter)/i.test(rec.title))return 'Bitters components';
 return 'Amaro components';
}
// Edges include the source's explicit component name, alternatives where the source
// leaves a variant unspecified, and separately labeled same-title comparisons.
const componentLinks=[];
function componentLink(parent,stock,reason,type='Documented component'){
 if(!historicalCatalog.some(r=>r.id===parent)||!historicalCatalog.some(r=>r.id===stock))throw Error('Invalid component link '+parent+' '+stock);
 if(!componentLinks.some(x=>x.parent===parent&&x.stock===stock))componentLinks.push({parent,stock,reason,type});
}
for(const parent of ['s1','s3','s4','s5','s7','s8','s9'])componentLink(parent,'s2','Strucchi describes the stock extraction method used for vermouth; exact botanical proportions are not disclosed.','Documented method');
componentLink('s9','s10','Vanilla tincture is specified in Strucchi’s vanilla vermouth.');
componentLink('s9','s11','Sugar syrup is specified in the same printed formula.');
for(const parent of ['c600-84','c604-98'])componentLink(parent,'cast-ess-vienna','The finished formula calls for Vienna bitter essence.');
for(const parent of ['c600-85','c603-96'])for(const stock of ['cast-ess-berlino-fino','cast-ess-berlino-sopraffino'])componentLink(parent,stock,'Berlin essence is cited on p. 240; the exact stock variant is not specified.','Named stock alternative');
for(const parent of ['c601-86','c601-87','c612-122','c613-126'])for(const stock of ['cast-ess-inglese-1','cast-ess-inglese-2','cast-ess-inglese-3'])componentLink(parent,stock,'English bitter essence is cited; these are the named source-book variants.','Named stock alternative');
for(const parent of ['c603-96','c613-126'])for(const stock of ['cast-ess-erbe-1','cast-ess-erbe-2','cast-ess-erbe-3'])componentLink(parent,stock,'Herbal essence is cited on p. 240; matching named variants are listed for comparison.','Named stock alternative');
for(const parent of ['c601-91','c603-95','c635-195'])componentLink(parent,'c629-173','Finished formula explicitly uses Mampe drops extract.');
for(const stock of ['c605-102','c605-103'])componentLink('c571-11',stock,'Angostura extract is named; variant not specified.','Named stock alternative');
for(const stock of ['c627-168','c627-169','c627-170','c627-171'])componentLink('c599-80',stock,'Danzig drops extract is named; variant not specified.','Named stock alternative');
for(const stock of ['c624-159','c624-160','c624-161'])componentLink('c601-91',stock,'Stomachic elixir extract is named; variant not specified.','Named stock alternative');
for(const stock of ['c608-110','c608-113'])componentLink('c603-95',stock,'Cinchona extract is named; exact stock not established.','Named stock alternative');
for(const stock of ['c606-104','c606-105'])componentLink('c635-195',stock,'Aromatic bitter extract is named; exact stock not established.','Named stock alternative');
const vermouthStocks=historicalCatalog.filter(r=>isSupporting(r)&&r.book==='Castoldi'&&/^Estratto per vermouth/i.test(r.title));
for(const parent of historicalCatalog.filter(r=>isFinishedFormula(r)&&r.book==='Castoldi'&&detailFor(r)?.ingredients?.some(i=>/^Vermouth extract\b/i.test(i))))for(const stock of vermouthStocks)componentLink(parent.id,stock.id,'The finished formula names vermouth extract generically; these are the standalone extract variants in Castoldi, not an identified required formula.','Named stock alternative');
for(const id of ['sala-213-49','sala-214-50'])if(historicalCatalog.some(r=>r.id===id))componentLink(id,'sala-216-51','Sala’s following instructions describe blending an alternative vermouth with finished Turin vermouth.','Related production method');
const normalizedTitle=rec=>rec.title.toLowerCase().replace(/\s*·.*$/,'').replace(/\s+\d+$/,'').trim();
for(const stock of historicalCatalog.filter(r=>isSupporting(r)&&recordKind(r)==='Supporting preparation'))for(const parent of historicalCatalog.filter(r=>isFinishedFormula(r)&&r.book===stock.book&&normalizedTitle(r)===normalizedTitle(stock)))componentLink(parent.id,stock.id,'Same historical name in the same book. The source does not establish that this particular stock is required by this finished formula.','Same-name reference');
function referenceList(links,other){
 const h=safeHTML;
 const groups=[...new Set(links.map(l=>l.type))];
 return groups.map(t=>'<h4>'+h(t)+'</h4><ul>'+links.filter(l=>l.type===t).map(l=>{const r=historicalCatalog.find(x=>x.id===l[other]);return '<li><button class="text-action" data-open-historical="'+h(r.id)+'">'+h(r.title)+'</button> <small>'+h(r.book)+' · p. '+h(r.page)+'</small><div class="note-status">'+h(l.reason)+'</div></li>'}).join('')+'</ul>').join('')
}
function componentLinksHTML(rec){
 const h=safeHTML,kind=recordKind(rec),links=componentLinks.filter(x=>x.parent===rec.id),used=componentLinks.filter(x=>x.stock===rec.id);
 if(isSupporting(rec))return '<div class="reader-detail"><h3>Role in finished recipes</h3><p>'+h(prepPurpose(rec))+' · supporting reference, not a finished beverage.</p>'+(used.length?referenceList(used,'parent'):'<p>No individual finished recipe has been linked to this stock or method yet. Its intended application is shown above; no use or dose is inferred.</p>')+'</div>';
 if(!isFinishedFormula(rec))return '';
 return '<div class="reader-detail"><h3>Components and preparations</h3>'+(kind==='Finished formula + extract'?'<p>This record includes its own stock formulation and finishing instructions. Both stages belong to the same recipe.</p>':'')+(links.length?referenceList(links,'stock'):'<p>No separately cataloged stock has been verified for this formula. Any extraction or syrup steps printed with it remain part of this recipe.</p>')+'<p><a href="#preparation-index" id="readerPrepIndex">Browse the supporting materials library</a></p></div>';
}
function activeCatalogStyles(scope){
 const records=historicalCatalog.filter(r=>catalogScopeMatches(r,scope));
 return guide.filter(g=>g[0]!=='Undetermined'&&records.some(r=>styleFor(r)===g[0]||(!isSupporting(r)&&relatedStyleMatches(r).some(m=>m.style===g[0]))));
}
