// Castoldi component and finishing-formula audit, 22 December 2026.
// Each printed table row is one record. Shared rows do not create artificial variants.
// The historical formula archive is not a collection of modern safe-to-make recipes.
guide.splice(guide.length-1,0,['Absinthe','Other related liqueurs','Anise and wormwood spirit tradition; historical reference outside the amaro family.','']);
styleProfiles.Absinthe=['Other related liqueurs','Anise and wormwood','Varies','Varies','Varies'];
for(const id of ['c597-74','c597-75'])updateRecordClassification(id,'Absinthe','Other liqueur','Historical formula','The printed title identifies Swiss absinthe; this is not an amaro.');
updateRecordClassification('c602-93','Aromatic elixir','Elixir','Historical formula','The printed title identifies a finished elixir; the ingredient list gives an aromatic oil blend and stated finish.');
const print630Url='https://www.mori.bz.it/gastronomia/Castoldi%20-%20Il%20Liquorista.pdf#page=640';
// Row keys, printed names, English labels, broad style, source category,
// extract grams, 85-degree alcohol liters, syrup liters (null = printed dash), water liters,
// matching stock records. Where a variant is not identified, links are alternatives.
const finishingRows630=[
 ['aromatico','Amaro aromatico','Aromatic bitter','Aromatic','Amaro',500,14.25,5.75,14,['c606-104','c606-105']],
 ['angostura','Amaro d’Angostura','Angostura bitter','Aromatic','Amaro',1000,14,10,10,['c605-102','c605-103']],
 ['karlsbad','Amaro di Karlsbad','Karlsbad bitter','Aromatic','Amaro',1000,13.25,8,11.75,['c632-179','c632-180','c632-181']],
 ['erbe-stomac','Amaro di erbe stomatiche','Stomachic herbal bitter','Kräuterlikör','Amaro',1000,13.25,12,7.75,[]],
 ['haftmann','Amaro di Haftmann','Haftmann bitter','Aromatic','Amaro',600,14.25,4,15.75,['c613-125','c621-149']],
 ['stettino','Amaro di Stettino','Stettin bitter','Kräuterlikör','Amaro',400,12.75,8,13.25,['c617-139']],
 ['turingia','Amaro di Turingia','Thuringian bitter','Aromatic','Amaro',500,12.75,14,7.25,['c634-190']],
 ['westfalia','Amaro di Westfalia','Westphalian bitter','Kräuterlikör','Amaro',400,14.25,5,14.75,['c634-191']],
 ['inglese','Amaro inglese','English bitter','Kräuterlikör','Amaro',1000,13,null,20,['c613-128','c613-129','c633-184','c633-185']],
 ['italiano','Amaro italiano','Italian bitter','Aromatic','Amaro',500,12.5,9.5,12,['c615-131','c637-199']],
 ['olandese','Amaro olandese','Dutch bitter','Aromatic','Amaro',500,14.25,3,16.25,['c616-132','c637-200']],
 ['polacco','Amaro polacco','Polish bitter','Aromatic','Amaro',500,14.25,2,17.75,['c616-133']],
 ['reale','Amaro reale','Royal bitter','Kräuterlikör','Amaro',350,12.75,12,9.25,['c616-134','c633-186']],
 ['rosa','Amaro alla rosa','Rose bitter','Aromatic','Amaro',500,12.75,14,7.25,['c634-187']],
 ['spagnuolo','Amaro spagnuolo','Spanish bitter','Aromatic','Amaro',500,12.75,12,9.25,['c616-136','c616-137','c616-138','c637-201']],
 ['stomatico','Amaro stomatico','Stomachic bitter','Kräuterlikör','Amaro',1000,13.25,null,19.75,['c617-140','c617-142']],
 ['breslavia-colonia','Amaro stomatico di Breslavia e Colonia','Breslau or Cologne stomachic bitter','Kräuterlikör','Amaro',1000,13,null,10,['c606-106','c606-107','c606-108','c609-114']],
 ['turco','Amaro turco','Turkish bitter','Aromatic','Amaro',500,14.25,8,11.75,['c634-189']],
 ['boonekamp','Amaro stomatico Boonekamp','Boonekamp stomachic bitter','Kräuterlikör','Amaro',200,15,0.5,18,['c631-177','c631-178']],
 ['assenzio','Assenzio svizzero','Swiss absinthe','Absinthe','Other liqueur',300,21.5,0.5,12,[]],
 ['elisir-stomatico','Elisir stomatico','Stomachic elixir','Herbal elixir','Elixir',1000,12.25,14,7.75,['c624-159','c624-160','c624-161']],
 ['elisir-alpine','Elisir stomatico d’erbe alpine','Alpine herbal elixir','Herbal elixir','Elixir',500,12.75,12,9.25,['c624-156','c624-157','c624-158']],
 ['gocce-amburgo-danzica','Gocce d’Amburgo e Danzica','Hamburg or Danzig drops','Aromatic bitters','Bitters',1000,13,null,20,['c627-166','c627-167','c627-168','c627-169','c627-170','c627-171']],
 ['gocce-fieber-thorner','Gocce Fieber e Thorner','Fieber or Thorner drops','Herbal bitters','Bitters',1200,15,8,10,['c628-172','c629-175']]
];
function appendAuditRecord(rec,details,audit){
 if(historicalCatalog.some(x=>x.id===rec.id))throw Error('Duplicate audited record '+rec.id);
 historicalCatalog.push(rec);researchedFormulas[rec.id]=details;classificationAudit[rec.id]=audit;
}
for(const [key,title,english,style,category,extract,spirit,syrup,water,stocks] of finishingRows630){
 const id='c630-finish-'+key;
 const stockNote=stocks.length?'The table names an extract, but does not select a numbered variant. Matching stock records are linked below.':'The named extract has not been independently identified as an exact stock formula in the current catalog. Do not substitute a similarly named essence or a finished beverage.';
 appendAuditRecord(
  {id,book:'Castoldi',year:'1921',page:'630',title:title+' · finishing table',english:english+' · finished blend',category,method:'Finishing blend of named extract, spirit, syrup and water',status:'Reference only',url:print630Url},
  {ingredients:['Named special extract: '+extract+' g','85% alcohol: '+spirit+' L','Syrup: '+(syrup===null?'None (printed dash)':syrup+' L'),'Water: '+water+' L'],method:'One row of the printed finishing-blend table. '+stockNote+' The paired names share one row, not independent printed variants. The printed values are transcribed as given; final volume and strength are not stated, and no home-scale conversion or safety claim is made. Historical research reference only.',url:print630Url,epubPages:[630],verification:'Visually checked against printed page 630 of the supplied EPUB'},
  {style,category,kind:'Historical formula',basis:'Finished blend specified in the printed table; broad editorial style based on the named family and available stock composition. '+stockNote}
 );
 for(const stock of stocks)componentLink(id,stock,'Printed p. 630 names this extract family in its finishing table. '+(stocks.length>1?'The book does not select a variant; these are alternatives, not simultaneous ingredients.':'This is the matching named extract in the current catalog.'),'Finishing-table stock');
}
for(const stock of ['c618-143','c618-144','c618-145','c638-203','c638-204','c638-205','c638-206','c638-207'])componentLink('c630-finish-stomatico',stock,'Related stomachic or restorative extract family; the finishing table does not establish that this differently named variant is the intended stock.','Finishing-family comparison');
styleGapNotes['Aromatic bitters']='The paired Hamburg and Danzig finishing row is provisionally classified by its named stock family; exact variant and predominant flavor are not specified.';
// These stock entries actually have their own printed finishing instruction.
updateRecordClassification('c610-120','Citrus','Amaro','Finished formula + extract','Printed p. 611 explicitly invokes the Spanish bitter finishing formula following the stock; the exact Spanish variant is not stated.');
componentLink('c610-120','c630-finish-spagnuolo','Printed p. 611 refers to the Spanish bitter finish; p. 630 provides the general Spanish bitter finishing row. The reference does not specify which alternative is intended.','Finishing-method cross-reference');
componentLink('c610-120','c616-135','Printed p. 611 refers to the Spanish bitter finish; this preceding extract-and-finish variant is a related source formula, not a confirmed exact substitution.','Finishing-method cross-reference');
updateRecordClassification('c626-164','Herbal elixir','Elixir','Finished formula + extract','Printed p. 626 explicitly calls for the English bitter II finishing procedure with its own stock quantity.');
componentLink('c626-164','c613-127','Printed p. 626 specifies the Amaro inglese II finish using one liter of the Swedish elixir extract; p. 614 provides that named method. Do not assume equal quantities of its original extract.','Finishing-method cross-reference');
updateRecordClassification('c630-176','Aromatic','Amaro','Finished formula + extract','Printed p. 631 explicitly states that the liqueur is composed as Amaro Angostura; the preceding Hamburg stock is retained in this record.');
componentLink('c630-176','c630-finish-angostura','Printed p. 631 invokes the Angostura finishing composition; printed p. 630 supplies the named general finishing row.','Finishing-method cross-reference');
updateRecordClassification('c636-197','Citrus','Amaro','Finished formula + extract','Printed p. 636 contains a separate liqueur composition following the stock. Orange and orange peel dominate the stock. Historical unsafe chemical ingredient: reference only.');
researchedFormulas['c636-197']={ingredients:['Oranges and orange peel: 1,000 g each','Wormwood: 125 g','Blessed thistle and galangal: 250 g each','Bogbean and gentian: 500 g each','Quassia wood: 85 g','60% alcohol: 23 L','Separate aromatic solution with cinnamon and clove oils, diethyl ether and alcohol (hazardous historical solvent; quantities omitted)','The page prints a subsequent finished liqueur composition'],method:'Printed p. 636 contains both a botanical stock and a finished liqueur blend. The historical stock contains diethyl ether, which is unsuitable for home beverage production. No operational preparation or scaling guidance is provided. Historical research only.',url:'https://www.mori.bz.it/gastronomia/Castoldi%20-%20Il%20Liquorista.pdf#page=646',epubPages:[636],verification:'Visually checked against printed p. 636 of supplied EPUB'};
updateRecordClassification('c635-195','Aromatic','Amaro','Finished formula + extract','Printed p. 635 contains a two-component stock and its own subsequent finishing blend.');
researchedFormulas['c635-195']={ingredients:['Mampe drops extract: 100 g','Aromatic bitter extract: 100 g','For finished liquor: preceding blended stock 26 g','90% alcohol: 14.25 L','Syrup: 10 L','Water: 9.75 L'],method:'The printed entry separately lists a compound stock and a liqueur composition, with a light-brown color note. Historical source reference only; the stock components require separate examination.',url:'https://www.mori.bz.it/gastronomia/Castoldi%20-%20Il%20Liquorista.pdf#page=645',epubPages:[635],verification:'Visually checked against printed p. 635 of supplied EPUB'};
const stettDetail=detailFor(historicalCatalog.find(x=>x.id==='c617-139'));
stettDetail.ingredients=stettDetail.ingredients.map(x=>x.startsWith('Alkanet:')?'Alkanet: 165 g':x);
stettDetail.method='The printed p. 617 lists the stock ingredients and spirit; finished composition is separately given in the p. 630 finishing table. Historical reference only.';
stettDetail.epubPages=[617];stettDetail.verification='Visually checked against printed p. 617 of supplied EPUB';
appendAuditRecord({id:'c629-klipp',book:'Castoldi',year:'1921',page:'629',title:'Gocce del Dott. Klipp',english:'Dr. Klipp drops extract',category:'Extract',method:'Botanical extract',status:'Reference only',url:'https://www.mori.bz.it/gastronomia/Castoldi%20-%20Il%20Liquorista.pdf#page=639'},
 {ingredients:['Cinnamon and cloves: 300 g each','Galangal, zedoary and gentian: 620 g each','Centaury: 1,250 g','60% alcohol: 20 L'],method:'Printed p. 629 gives this extract as a separate entry. No matching finished dose is specified in the page-630 table. Historical reference only.',epubPages:[629],verification:'Visually checked against printed p. 629 of supplied EPUB'},
 {style:'Botanical extract',category:'Extract',kind:'Supporting preparation',basis:'Printed under the extract chapter; no finished blend is identified.'});
// Stock dependencies, distinguished from finished beverage links.
const addDependencies=(parent,stocks,reason,type='Named stock alternative')=>stocks.forEach(stock=>componentLink(parent,stock,reason,type));
for(const parent of ['c606-108','c610-119','c613-128','c617-142','c626-164','c627-171','c629-173','c629-175'])componentLink(parent,'c605-103','The original text invokes Angostura II as an extraction procedure. This is procedural reuse, not an instruction to add Angostura extract.','Extraction-method cross-reference');
componentLink('c628-172','c608-110','Printed p. 628 explicitly specifies cinchona extract I on p. 608.','Documented component');
for(const parent of ['c632-180','c634-188','c635-194','c635-196'])componentLink(parent,'c629-173','The printed ingredient list calls for Mampe drops extract.','Documented component');
componentLink('c632-181','c632-180','Printed p. 632 explicitly calls for the preceding Karlsbad variant II.','Documented component');
componentLink('c633-183','cast-ess-greco','Printed p. 633 explicitly cites Greek amaro essence on p. 241. This is a stock ingredient, not the finished Greek bitter.','Documented component');
componentLink('c635-196','cast-ess-amburgo','Printed p. 636 continuation specifies Hamburg amaro essence in the separate aromatic solution.','Documented component');
componentLink('c634-189','c636-197','Printed p. 634 names Grünewald extract; this linked formula includes its own stock stage (not the finished beverage).','Documented component');
componentLink('c634-190','c636-197','Printed p. 634 names Grünewald extract; use the stock stage for historical identification only.','Documented component');
componentLink('c634-190','c629-174','Printed p. 634 specifies Stettin drops extract, distinct from Stettin amaro.','Documented component');
componentLink('c634-190','c626-163','Printed p. 634 specifies Sailors’ elixir extract; its stock stage is in the linked recipe.','Documented component');
addDependencies('c634-191',['c608-110','c608-113'],'Cinchona amaro extract is named, but the stock variant is unspecified.');
addDependencies('c634-189',['c617-140','c617-142'],'A stomachic amaro extract is named, but no variant is identified.');
for(const parent of ['c635-192','c635-193'])addDependencies(parent,['c621-150','c621-151','c621-152','c621-153'],'Malakoff stock is named; the book gives distinct stock variations, without specifying one here.');
addDependencies('c637-202',['c616-134','c633-186'],'Royal amaro extract is named; exact stock entry not specified.');
addDependencies('c638-203',['c613-128','c613-129','c633-184','c633-185'],'English amaro extract is named, not a compound essence; the specific variant is unstated.');
addDependencies('c638-204',['cast-ess-inglese-1','cast-ess-inglese-2','cast-ess-inglese-3'],'The printed p. 638 cites English amaro essence on p. 241; numbered variant not specified.');
addDependencies('c638-207',['cast-ess-erbe-1','cast-ess-erbe-2','cast-ess-erbe-3'],'The printed p. 638 names stomachic herbal amaro essence; variant not specified.');

// Earlier compound-essence chapter: these are stock references, not additional drinks.
function addEssenceAudit(id,title,english,page,ingredients){
 const url='https://www.mori.bz.it/gastronomia/Castoldi%20-%20Il%20Liquorista.pdf#page='+ (page+10);
 appendAuditRecord({id,book:'Castoldi',year:'1921',page:String(page),title,english,category:'Extract',method:'Compound essence',status:'Reference only',url},
 {ingredients,method:'Printed compound-essence chapter. Composition identified from the supplied scan; concentrated ingredients are recorded for identification, not as a safe-to-produce beverage formula. No home dosing or scaling is supplied.',url,epubPages:[page],verification:'Visually checked against printed p. '+page+' of supplied EPUB'},
 {style:'Botanical extract',category:'Extract',kind:'Supporting preparation',basis:'The source gives a compound essence used as an ingredient in other historical preparations.'});
}
const spanishEssences=[
 ['Bitter orange','French wormwood','Calamus','Angelica','Clove','Cinnamon','Curly mint','Chamomile','Wormwood alcoholate','Gentian','Galangal'],
 ['Bitter orange','Lemon','French wormwood','Calamus','Angelica','Clove','Cinnamon','Coriander','Curly mint','Mace','Juniper'],
 ['Bitter orange','French wormwood','Calamus','Angelica','Clove','Cinnamon','Curly mint','Chamomile'],
 ['Bitter orange','French wormwood','Calamus','Angelica','Clove','Cinnamon','Wormwood alcoholate','Juniper']
];
const spanishStockIds=spanishEssences.map((ings,i)=>{
 const id='cast-ess-spagnuolo-'+(i+1);
 addEssenceAudit(id,'Amaro spagnuolo · essence column '+(i+1),'Spanish bitter compound essence, variant '+(i+1),242,ings);
 return id;
});
for(const id of ['cast-ess-amburgo','cast-ess-inglese-3','cast-ess-stonsdorf','cast-ess-stettino','c632-182','c635-192'])addDependencies(id,spanishStockIds,'The source names Spanish bitter essence. Printed p. 242 gives four distinct composition columns; no variant is specified by this reference.');
componentLink('cast-ess-stettino','cast-ess-berlino-fino','The printed p. 243 expressly references fine bitter on p. 240.','Documented component');
addEssenceAudit('cast-ess-chartreuse','Chartreuse · compound essence','Chartreuse-style compound essence',245,['Maraschino essence','Lemon','Double-rectified fennel','Mace','Clove','Celery','Lemon balm','Cinnamon','Curly mint','Tarragon','Angelica','Orange blossom']);
componentLink('c635-192','cast-ess-chartreuse','The stock names Chartreuse essence; printed p. 245 contains the matching compound essence. This is Castoldi’s historical formulation, not the commercial proprietary recipe.','Documented component');

// Sala labels the explicit intended application, but does not identify a particular finishing formula.
const salaChinaParents=historicalCatalog.filter(x=>x.book==='Sala'&&isFinishedFormula(x)&&styleFor(x)==='Chinato vermouth');
for(const x of salaChinaParents)componentLink(x.id,'sala-103-10','Sala describes the cinchona extract as intended for cinchona vermouth. No exact dose or requirement in this particular recipe is established.','Source-stated application');
// Keep same-name stocks cross-linked without presenting them as confirmed ingredients.
const stockName=x=>x.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/\s*·.*$/,'').replace(/\bdi\b|\bd\b|\bdella\b/g,' ').replace(/\s+/g,' ').trim();
const stockEntries=historicalCatalog.filter(isSupporting);
for(const x of stockEntries)for(const y of historicalCatalog.filter(r=>isFinishedFormula(r)&&r.book===x.book&&stockName(r)===stockName(x)))componentLink(y.id,x.id,'Matching historical name after normalizing Italian punctuation; the source does not identify this exact stock as an ingredient.','Same-name reference');
// For sources with a reference to other components not yet independently cataloged,
// display the missing dependency, rather than inventing a formula or using the wrong substance.
const pendingComponents={
 'c630-finish-erbe-stomac':'Exact stomachic herbal extract not identified. The chapter has similarly named aromatic herb stocks and compound essences; these are not assumed interchangeable.',
 'c630-finish-assenzio':'The named Swiss absinthe extract has not been identified as a standalone stock in the current catalog; the two finished absinthe formulas are distinct.',
 'c632-180':'Fine bitter essence is named; an exact variant is not established.',
 'c632-181':'Vanilla extract and cognac extract (p. 318) are named; exact Castoldi stock recipes are not yet cataloged.',
 'c634-188':'Rum, blessed thistle, gentian, galangal, angelica and ginger stocks are named; exact tincture formulas are not yet indexed.',
 'c634-190':'Hunting liqueur extract is named; exact stock recipe is not indexed.',
 'c634-191':'Green stomachic amaro and Bishop liqueur stocks are named; exact formulas are not established.',
 'c635-192':'The Spanish bitter essence variant is unspecified; four printed variants are linked as alternatives.',
 'c635-194':'Ginger extract and capsicum tincture are named; the exact stock recipes are not indexed.',
 'c635-196':'Orange, ginger and wormwood extracts are named; exact source stock recipes are not indexed.',
 'c636-198':'Gentian tincture and bitter stomachic tincture are named; no exact stock formulas established.',
 'c638-204':'Vanilla extract is named; exact Castoldi stock formula not established.',
 'cast-ess-amburgo':'Spanish bitter essence variants are linked; the exact French curaçao essence remains unresolved.',
 'cast-ess-garofano':'Bitter stomachic herbs essence named but exact composition not established.',
 'cast-ess-polacco':'Perfetto amore and fine bitter essences named; exact variants not established.',
 'cast-ess-stonsdorf':'The Spanish bitter essence variant is unspecified; four printed variants are linked as alternatives.',
 'cast-ess-stettino':'Fine Berlin bitter is explicitly referenced; the Spanish bitter essence variant remains unspecified.'
};
// Explicitly audit stock link status, with a separate distinction between
// actual source-documented use, alternative comparisons and unresolved stock records.
function componentCoverage(rec){
 const incoming=componentLinks.filter(x=>x.stock===rec.id),outgoing=componentLinks.filter(x=>x.parent===rec.id);
 const use=incoming.filter(x=>isFinishedFormula(historicalCatalog.find(r=>r.id===x.parent)));
 const functional=incoming.filter(x=>!['Same-name reference','Source-stated application','Finishing-family comparison'].includes(x.type));
 const stockUses=incoming.filter(x=>isSupporting(historicalCatalog.find(r=>r.id===x.parent))&&!['Same-name reference','Source-stated application','Finishing-family comparison','Extraction-method cross-reference'].includes(x.type));
 const evidence=use.filter(x=>!['Same-name reference','Source-stated application','Finishing-family comparison','Finishing-method cross-reference','Extraction-method cross-reference','Related production method'].includes(x.type));
 if(evidence.length)return {label:'Finished formula linked',note:'The source identifies the ingredient family or the documented method. The links distinguish exact references from unspecified variants.'};
 if(stockUses.length)return {label:'Used in another stock',note:'The historical text names this ingredient family in a further compound stock. This does not establish a drinking-strength recipe.'};
 if(use.length)return {label:'Related finished formula',note:'The book names this use or shares the historical name, but no exact dependency or dose has been established.'};
 if(functional.length||outgoing.length)return {label:'Stock or method cross-reference',note:'A stock dependency or method reference has been documented; no exact finished blend is established for this record.'};
 return {label:'No verified finished use',note:'Reviewed the indexed stock and finishes. No exact matching formula or compound dependency has been established; retain as a standalone reference, without guessing a dose.'};
}
componentLinksHTML=function(rec){
 const h=safeHTML,kind=recordKind(rec),links=componentLinks.filter(x=>x.parent===rec.id),used=componentLinks.filter(x=>x.stock===rec.id);
 const pending=pendingComponents[rec.id]?'<p class="note-status"><strong>Unresolved component:</strong> '+h(pendingComponents[rec.id])+'</p>':'';
 if(isSupporting(rec)){
  const status=componentCoverage(rec);
  const finishedUses=used.filter(x=>isFinishedFormula(historicalCatalog.find(r=>r.id===x.parent))),stockUses=used.filter(x=>isSupporting(historicalCatalog.find(r=>r.id===x.parent)));
  return '<div class="reader-detail"><h3>Component and method audit</h3><p>'+h(prepPurpose(rec))+' · supporting reference, not a finished beverage.</p><p><strong>'+h(status.label)+'</strong> '+h(status.note)+'</p>'+
   (finishedUses.length?'<h4>Finished recipe references</h4>'+referenceList(finishedUses,'parent'):'')+
   (stockUses.length?'<h4>Referenced by other stocks or methods</h4>'+referenceList(stockUses,'parent'):'')+
   (links.length?'<h4>Components or methods referenced by this stock</h4>'+referenceList(links,'stock'):'')+pending+'</div>';
 }
 if(!isFinishedFormula(rec))return '';
 return '<div class="reader-detail"><h3>Components and preparations</h3>'+(kind==='Finished formula + extract'?'<p>This source includes its own stock and a finishing instruction, either explicitly printed or cross-referenced. Both stages belong to the same historical recipe.</p>':'')+
  (links.length?referenceList(links,'stock'):'<p>No separately cataloged stock has been verified. Any extraction or syrup steps printed with the formula remain part of the recipe.</p>')+
  (used.length?'<h4>Other records referencing this formula or its stock stage</h4>'+referenceList(used,'parent'):'')+
  pending+'<p><a href="#preparation-index" id="readerPrepIndex">Browse the supporting materials library</a></p></div>';
};
