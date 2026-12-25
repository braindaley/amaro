// Batch 1. Preserve original scale; no modern dosage or shelf-life claim.
// Each reviewed entry contains the documented method and any recoverable preparations.
{
 const L=items=>items.map(legacyIngredient);
 const stageFrom=(name,id,start,end,steps)=>S(name,L(detailFor(historicalCatalog.find(r=>r.id===id)).ingredients.slice(start,end)),steps);
 const source=(id)=>detailFor(historicalCatalog.find(r=>r.id===id)).ingredients;
 const add=(id,fields)=>{if(!historicalCatalog.some(r=>r.id===id))throw Error('Unknown review ID: '+id);reviewedRecipes[id]=fields};
 const G='Gorini, 1876: supplied digitized text and the earlier structured table. The raw OCR is not reliable for every numeral.';
 const V='Vialardi, 1854: existing ingredient and method transcription checked against the printed page in earlier research; not a new scan inspection.';
 const C=(pages)=>'Castoldi, 1921: supplied printed page image(s) '+pages+' rechecked for this review.';
 const historical='Historical documentation, not a tested modern beverage recipe.';
 const finishing=(duration)=>[
  'The printed method chops or crushes the botanicals according to their nature, then infuses them in the wine for '+duration+'.',
  'Separate the wine from the solids. The author adds raw sugar and wine spirit after infusion, adjusting both to the wine and the desired result; no fixed quantities are provided.',
  'Dissolve the sugar, clarify and filter. Historical clarification mentions isinglass, powdered egg white and animal charcoal; no dose is supplied. Store in clean, odor-free vessels.'
 ];
 for (const [id,duration,status,extra] of [
  ['g138-vermouth','four to six hours','Needs correction','The raw OCR conflicts with the structured numeric table (notably the gentian, elecampane and nutmeg rows). The earlier readings are retained as provisional, not independently confirmed.'],
  ['g139-vermouth','four to six hours','Needs correction','The earlier table reads wine spirit at 36° while the raw OCR reads 86°. The original degree and some botanical amounts require image confirmation.'],
  ['g140-torino','four to six hours','Needs correction','Several numerals in the raw OCR are garbled. The earlier structured quantities are preserved provisionally. Do not confuse this table with the later prose version.'],
  ['g141-china','four to six hours','Needs correction','The earlier table and raw OCR disagree on the Pontic wormwood quantity. The earlier table is retained provisionally.'],
  ['g321-torino','about six hours','Source limitation','The later prose version expressly leaves sugar and spirit to the maker. No finished strength or sugar target is given.']
 ]) {
  const rows=L(source(id));
  if(!rows.some(x=>/sugar/i.test(x.name)))rows.push(I('Raw sugar','As needed','','Amount not specified'));
  if(!rows.some(x=>/spirit/i.test(x.name)))rows.push(I('Wine spirit','As needed','','Strength and quantity not specified'));
  add(id,{status,evidence:G,note:extra+' '+historical,stages:[S('Wine infusion and finishing',rows,finishing(duration))]});
 }
 add('g320-toscano',{status:'Source limitation',evidence:G,note:'The source does not define the volume of one barrel, and the historical ounces, denari and boccali are not assigned modern conversions. '+historical,stages:[S('Wine infusion and bottling',L(source('g320-toscano')),[
  'The author infuses the listed aromatics in one barrel of excellent sweet white wine for 24 hours.',
  'The source calls for assessing fragrance and extending the infusion by a few hours if necessary. The optional quassia is an alternative for greater bitterness.',
  'Strain the liquid and bottle. The text mentions reusing the remaining aromatics for another 12–15 boccali of wine; this is a separate optional use, not part of the first batch.'
 ])]});
 add('v571-amaro-inglese',{status:'Source limitation',evidence:V,note:'Theriac is a historical compound without a formulation in this entry. The initial spirit strength and the modern meaning of 24 degrees are not established here. '+historical,stages:[
  stageFrom('Maceration','v571-amaro-inglese',0,6,['The printed preparation macerates the listed botanicals and theriac in 0.4 L of wine spirit for eight days, shaking occasionally. Remove the botanicals.']),
  stageFrom('Sweetening and finishing','v571-amaro-inglese',6,undefined,['The author dissolves the sugar in water, combines this with the strained extract and the remaining wine spirit, and filters. No final yield is given.'])
 ]});
 add('v577-vermouth',{status:'Complete as printed',evidence:V,note:'The printed formula specifies 5 L of wine at the start, not a measured recovered yield. No sugar or spirit addition is prescribed. '+historical,stages:[
  S('Wine infusion and finishing',L(source('v577-vermouth')),['The author coarsely crushes the listed botanicals and macerates them in the white wine for ten days, agitating occasionally.','Remove the solids and filter.'])
 ]});
 add('caracciolo-vermouth',{status:'Needs correction',evidence:'Existing transcription of the published Caracciolo manuscript image; handwritten readings remain provisional.',note:'The barrel volume is not supplied. The paired once and grammi readings are recorded separately rather than treated as exact conversions. The manuscript does not establish the concentration of its three essences, nor a distinct timing for their addition. '+historical,stages:[
  S('Wine infusion and bottling',L(source('caracciolo-vermouth')),['The manuscript specifies suspending the botanicals in a bag in sweet, flavorful white wine for 15 days.','Remove the bag and press it; the manuscript then calls for bottling. The timing of the listed essences is not explicit and is not invented here.'])
 ]});
 add('c607-109',{status:'Complete as printed',evidence:C('607'),yield:'10 L (stated)',alcohol:'40% (stated)',note:'The extract is made at its own printed scale; only 3 L is used in the finished formula. The source calls the extraction a digestion and does not give a separate temperature or recovered stock volume. '+historical,stages:[
  stageFrom('Botanical extract','c607-109',0,22,['The author specifies digestion of the botanicals in the listed alcohol and water for 8–15 days. The resulting extract is used in the finishing formula.']),
  S('Finished liqueur',[I('Extract from the first stage','3','L'),I('Alcohol, 90°','2.2','L'),I('Sugar','3','kg'),I('Water','2.8','L')],['The printed finished formula combines 3 L of the preceding extract with the additional spirit, sugar and water. Dissolving the sugar in the finishing water is an editorial explanation of the stated blend, not an additional ingredient.','The stated product is 10 L at 40% alcohol; the published quantity and strength are retained, not recalculated.'])
 ]});
 add('c608-111',{status:'Needs correction',evidence:C('608'),note:'The gentian figure appears to read 35 g, but the first digit is obscured. The author does not give a digestion time or syrup composition for this entry. No measured final yield is printed. '+historical,stages:[
  stageFrom('Botanical extract','c608-111',0,7,['The printed recipe calls for digestion of the botanicals in the 90° alcohol and water. It does not specify duration.']),
  S('Finished liqueur',[I('Extract from the first stage','1.2','L'),I('Alcohol, 90°','4','L'),I('Arrack','0.2','L'),I('Malaga wine','0.3','L'),I('Syrup','1.2','L','Composition not specified in this entry'),I('Water','3.2','L')],['The finishing formula lists the preceding extract, spirit, arrack, Malaga wine, syrup and water as the blend. No independent finishing time or final yield is provided.'])
 ]});
 add('c612-123',{status:'Source limitation',evidence:C('612–613'),note:'The source calls for prolonged digestion but gives no exact duration or strength for the additional 4.5 L of alcohol. '+historical,stages:[
  stageFrom('Botanical extract','c612-123',0,8,['The author describes prolonged digestion, followed by straining, pressing and filtration.']),
  S('Sweetening and blending',[I('Extract from the first stage','1.5','L'),I('Additional alcohol','4.5','L','Strength unspecified'),I('Sugar','2','kg'),I('Water','As needed','','For 4.5 L finished syrup; exact water quantity not printed')],['The historical formula uses 4.5 L of syrup containing 2 kg sugar. The printed syrup volume is the target, not an added 4.5 L of water.','The author dilutes the 1.5 L of extract with 4.5 L alcohol and adds the 4.5 L syrup. No measured finished yield is printed.'])
 ]});
 add('c613-127',{status:'Source limitation',evidence:C('614'),yield:'10 L (stated)',alcohol:'28% (stated)',note:'The source lists the stock and finishing proportions but does not specify an extraction procedure or duration for variant II. The stock alcohol and water are given by weight. '+historical,stages:[
  stageFrom('Botanical extract','c613-127',0,14,['The printed variant gives the botanical mixture and its extraction alcohol and water. No extraction duration is specified for this variant; it is not inferred from variant I.']),
  S('Finished liqueur',[I('Extract from the first stage','0.6','L'),I('Alcohol, 90°','2.7','L'),I('Sugar','0.5','kg'),I('Water','6.5','L')],['The printed blend combines 0.6 L of the first-stage extract with the additional alcohol, sugar and water. Dissolving the sugar in the finishing water is an editorial explanation.','The stated product is 10 L at 28% alcohol.'])
 ]});
 add('c617-141',{status:'Source limitation',evidence:C('616 and 618'),yield:'20 L (stated for referenced Amaro Spagnuolo I finishing blend)',note:'The extraction spirit strength and method for the stock are not supplied. The finishing proportions are explicitly imported from Amaro Spagnuolo I on p. 616, not from a similarly named formula. '+historical,stages:[
  stageFrom('Botanical extract','c617-141',0,8,['The source gives the botanical stock formula with 20 L of alcohol. It does not state the strength or duration.']),
  S('Finished liqueur',[I('Extract from the first stage','1.75','L'),I('Alcohol, 90°','6.25','L'),I('Water','6','L'),I('Syrup','6','L','Composition not specified in referenced entry')],['The original entry directs the reader to use the Amaro Spagnuolo I finishing method. Its quantities, reproduced here, combine the preceding extract with alcohol, water and syrup; the stated yield is 20 L.'])
 ]});
 for(const [id,stockYield] of [['c621-150','20 L'],['c621-151','18 L']]){
  const items=source(id),cut=items.findIndex(x=>x.startsWith('Prepared extract'));
  add(id,{status:'Source limitation',evidence:C('621–622'),yield:'10 L (stated)',alcohol:'42% (stated)',note:'The stated strength is internally questionable: 4.7 L of 95° spirit alone supplies more than 42% of a nominal 10 L before adding the extract. The printed quantities are preserved without correction. '+historical,stages:[
   stageFrom('Botanical extract',id,0,cut,['The author macerates until the botanicals are exhausted, presses and filters. The printed recovered extract volume for this variant is '+stockYield+'.']),
   S('Syrup',[I('Refined sugar','2.3','kg'),I('Water','As needed','','For 5.3 L finished syrup; precise water amount not stated')],['The printed finish calls for 5.3 L of syrup containing 2.3 kg of refined sugar; the exact water quantity is not stated.']),
   S('Finished liqueur',[I('Extract from the first stage','600–650','g'),I('Alcohol, 95°','4.7','L'),I('Syrup from the second stage','5.3','L')],['The printed formula dilutes the weighed extract with the specified spirit, then adds the measured syrup. The author gives a nominal 10 L at 42%, retained here as an archival claim.'])
  ]});
 }
 add('c655-208',{status:'Source limitation',evidence:C('655'),note:'The author assumes wine already adjusted to the required strength without specifying that strength in this formula. He presents these formulas as general guidance, not exact commercial recipes. The optional historical bitter-almond peel tincture is not prepared here. '+historical,stages:[
  S('Wine infusion',L(source('c655-208').slice(0,17)),['The historical text macerates the aromatic mixture in the pre-adjusted white wine for five to six days.','Decant and clarify with isinglass (quantity not stated). Leave to rest for 15 days.']),
  S('Optional finish',[I('Good cognac','3','L','One of the two optional historical alternatives')],['The source suggests an optional cognac finish, or alternatively a tincture of roasted bitter-almond peel. The latter is retained as a historical note, not a preparation for use.'])
 ]});
}
{
 // The complete primary formula and the optional correction are distinct.
 reviewedRecipes['c656-209']={
  status:'Source limitation',evidence:'Castoldi, 1921: supplied printed p. 656 rechecked for this review.',
  note:'The primary formula has a five-day maceration and eight-day rest. The source also describes a separate historical adjustment if it is too bitter. That adjustment uses roasted bitter-almond peel tincture, which is not recommended or operationally reproduced here. The primary historical formula is not a validated modern beverage recipe.',
  stages:[S('Wine maceration and bottling',[
   I('Greater wormwood','125','g'),I('Gentian','60','g'),I('Angelica root','60','g'),I('Blessed thistle','125','g'),I('Aromatic calamus','125','g'),I('Elecampane','125','g'),I('Lesser centaury','125','g'),I('Germander','125','g'),I('Chinese cinnamon','100','g'),I('Nutmeg','15','g'),I('Fresh oranges, cut into pieces','6'),I('Sweet white wine','95','L'),I('Alcohol, 85°','5','L'),I('Isinglass','Amount not stated','','Clarification')
  ],['The printed method macerates the aromatics in the sweet white wine and alcohol for five days.','Decant and clarify with isinglass. The author rests the liquid another eight days, decants again, then bottles.']),
  S('Optional historical adjustment (archival only)',[
   I('Bitter vermouth','50','L'),I('Ordinary white wine','42','L'),I('Grape sugar','4','L','The source prints this as a volume'),I('Roasted bitter-almond peel tincture','','','Historical ingredient; not a recommended preparation'),I('Alcohol, 85°','4','L'),I('Caramel','Amount not stated','','Golden yellow color')
  ],['The source records a separate correction for excessive bitterness, aiming for golden-yellow color and two clarifications. The optional historical tincture is not prepared or recommended here.'])]
 };
}
