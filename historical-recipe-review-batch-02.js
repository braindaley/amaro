// Castoldi, 1921, pp. 658–668. Source image review; historical scale preserved.
{
 const evidence=p=>'Castoldi, 1921, printed '+p+'; supplied page images.';
 const add=(id,fields)=>{
   const r=historicalCatalog.find(r=>r.id===id);if(!r)throw Error('Unknown recipe '+id);
   reviewedRecipes[id]=fields;
   const pages=fields.evidence.match(/pp?\. (\d+)(?:–(\d+))?/);
   if(pages){const start=Number(pages[1]),end=Number(pages[2]||pages[1]);detailFor(r).epubPages=Array.from({length:end-start+1},(_,i)=>start+i);}
 };
 const g=(name,qty,note='')=>I(name,String(qty),'g',note);
 const kg=(name,qty,note='')=>I(name,String(qty),'kg',note);
 const l=(name,qty,note='')=>I(name,String(qty),'L',note);
 const ingredients=id=>detailFor(historicalCatalog.find(r=>r.id===id)).ingredients.map(text=>{
   const [name,...rest]=text.split(':');const value=rest.join(':').trim();
   const match=value.match(/^([\d.,–-]+)\s+(g|kg|L)\b$/);
   return match?I(name.trim(),match[1],match[2]):legacyIngredient(text);
 });
 const general=['Moisten the crushed aromatic botanicals with the listed spirit before adding the wine. Castoldi also allows a separate extract prepared by displacement (percolation).','The table supplies ingredient proportions, but no individual infusion duration or finishing sequence.'];
 const noSpirit=['The published table gives the botanical mixture and wine without added spirit. It does not specify the infusion duration, sweetening or finishing sequence.'];
 for(let n=213;n<=228;n++){
   const id='c658-'+n,rows=ingredients(id),hasSpirit=rows.some(i=>i.name==='80% alcohol');
   // XVII: the final row of the botanical table specifies 20 g thyme.
   if(n===224)rows.splice(rows.findIndex(i=>i.name==='80% alcohol'),0,g('Thyme',20));
   let stages=[S('Wine and botanical mixture',rows,hasSpirit?general:noSpirit)];
   let note='The finished yield, sweetness and alcohol percentage are not specified. This is a historical formula, not a tested modern beverage.';
   if(n===213){
     stages=[S('Wine and botanical mixture (variant VI)',rows,['Moisten the crushed botanicals with the listed alcohol before adding the water and wine. The table does not give an infusion duration.'])];
     note='A separate production variant uses the same botanicals in 5 L of 90° spirit. The filtered tincture is combined with 50 L sweet white wine, 85 L water, 15 kg sugar and 100 g caramel, then clarified with gelatin (amount unspecified). The two versions are alternatives, not successive stages. A further finer variant uses 135 L of wine instead of the wine-water mixture and a reduced quantity of sugar (printed amount unclear).';
   }
   if(n===221){
     stages=[S('Wine maceration and finishing',[...rows,I('Sugar','As desired','','No fixed quantity'),I('Additional alcohol','As desired','','No fixed quantity'),I('Isinglass or powdered egg white','Amount unspecified')],['Cut and crush the botanicals and macerate them in wine.','Separate the liquid. Adjust the sugar and alcohol to the quality of the wine and desired taste, dissolving the sugar before clarification.','The historical formula mentions isinglass and powdered egg white for clarification. It does not specify an infusion or clarification time.'])];
     note='The table lists 1 L of 80° alcohol; the prose leaves further sweetening and fortification to the maker. No final sweetness, strength or volume is stated.';
   }
   if(n===222){
     stages=[S('Wine maceration and bottling',rows,['The author describes maceration in sweet white wine for 24 hours, with a few additional hours if the fragrance is insufficient.','Strain and bottle. A second extraction of the used botanicals in 12–15 L of wine is optional and is not part of the first batch.'])];
     note='The table specifies 20 L wine and 0.5 L of 80° alcohol. The accompanying prose calls the wine a barrel and does not repeat its alcohol quantity. The final yield and strength are not specified.';
   }
   add(id,{status:'Source limitation',evidence:evidence('pp. 658–660'),stages,note});
 }
 add('c660-229',{status:'Source limitation',evidence:evidence('pp. 660–661'),note:'The original starts with approximately 50 L of grape must; no fermentation time, finished strength or yield is specified. This historical formula uses calamus and other medicinal botanicals and is not suitable for home production.',stages:[
  S('Grape must',[l('Juice of partially dried white grapes (preferably sweet golden Trebbiano)',50,'Approximate'),I('Grape skins','All or part')],['The historical method partially dries ripe white grapes, presses the juice and begins fermentation in glass with all or some of the skins.']),
  S('Aromatic bags',[g('Bag 1 — crushed gentian',80),g('Bag 1 — Roman wormwood tops',55),g('Bag 1 — centaury tops',55),g('Bag 1 — bitter orange peel',40),g('Bag 2 — aromatic calamus',80),g('Bag 2 — elecampane',80),g('Bag 2 — galangal',40),g('Bag 2 — Pontic wormwood tops',27),g('Bag 2 — clary sage',27),g('Bag 2 — powdered orris root',27),g('Bag 3 — yellow cinchona bark',27),g('Bag 4 — coriander',80),g('Bag 4 — Chinese cinnamon',13),g('Bag 4 — cloves',7),g('Bag 4 — nutmeg',10)],['Four separate cloth bags hold the listed aromatic mixtures. They are introduced after fermentation becomes apparent, rather than all mixed into one bag.','The original describes leaving the bags until their aroma is exhausted, pressing them well and filtering the liquid.'])
 ]});
 add('c662-232',{status:'Complete as printed',evidence:evidence('p. 662'),note:'The source uses 100 L of aged wine and the entire recovered extract, not a stated 100 L final yield. It gives no additional sugar or alcohol target.',stages:[
  S('Cognac extract',[kg('Wormwood tops',1.5),g('Iva yarrow leaves',500),g('Ginger',15),g('Cinnamon',15),g('Nutmeg',10),l('Good cognac',10)],['Macerate for one week. Strain the liquid, press the residue, combine the two portions and filter.']),
  S('Wine blend',[I('Recovered cognac extract','All'),l('Good aged wine',100)],['Combine the extract with the wine and leave to rest for several months.'])
 ]});
 const base='Prepared ordinary vermouth';
 const vermouthExtract=q=>l('Prepared vermouth extract',q,'The source does not select an extract formula.');
 const sugarWater=(s,w)=>[kg('White sugar',s),l('Water',w)];
 add('c665-240',{status:'Source limitation',evidence:evidence('p. 665'),note:'This first version is a method rather than a fixed formula. It specifies neither a vermouth base, the concentration or quantity of cinchona extract, nor a finished yield.',stages:[
 S('Chinato botanical mixture',[I('Ordinary vermouth botanical mixture','Amount unspecified'),I('Extract of crushed Calisaya cinchona bark','Amount unspecified')],['The author describes incorporating the cinchona extract into the aromatic maceration used for ordinary vermouth. No independent finishing procedure is given.'])
 ]});
 add('c665-241',{status:'Source limitation',evidence:evidence('p. 665'),yield:'100 L (stated)',note:'Ordinary vermouth and the prepared vermouth extract are existing ingredients; their specific formulas are not prescribed. The variable tincture addition makes the stated volume nominal.',stages:[
  S('Cinchona tincture',[kg('Crushed Calisaya cinchona bark',3),l('Alcohol, 95°',25)],['The source describes cold maceration for approximately 15 days. Separate the tincture from the bark.']),
  S('Sugar syrup',sugarWater(5,5),['Dissolve the sugar in the water to obtain 8 L of syrup (stated).']),
  S('Finished vermouth',[l('Cinchona tincture','2–2.5'),l('Sugar syrup',8),vermouthExtract('0.5'),l(base,89),I('Cochineal red','A little'),I('Caramel','A little')],['Blend the tincture, syrup, extract and ordinary vermouth. Color with a little cochineal red and caramel.'])
 ]});
 add('c665-242',{status:'Source limitation',evidence:evidence('p. 665'),yield:'100 L (stated)',note:'The source does not specify the particular base vermouth or the composition of the prepared extract. No separate resting or clarification time is supplied.',stages:[
  S('Finished vermouth',[l(base,90),l('Aged Barolo wine',8),kg('Sugar (pilé)',4),vermouthExtract('0.5'),l('Alcohol, 95°',1)],['Combine the ordinary vermouth, Barolo, sugar, extract and spirit. The author gives a nominal yield of 100 L.'])
 ]});
 add('c665-243',{status:'Source limitation',evidence:evidence('p. 665'),note:'The second version is an alternative wine base rather than a new fixed formula. It does not select a particular botanical mixture, sugar amount or final strength.',stages:[
  S('Red-wine vermouth variant',[I('Red wine','All wine in the chosen base formula'),I('White wine','Optional: half of wine in an equal red-white blend')],['The author allows any preceding ordinary vermouth formula to be made with red wine instead of white wine, or with an equal mixture of red and white wine.'])
 ]});
 add('c667-248',{status:'Source limitation',evidence:evidence('p. 667'),note:'The bitter-orange tincture and grape syrup are prepared ingredients; the source does not specify their concentrations. Clarifying-agent amount and measured yield are not supplied.',stages:[
  S('Madeira maceration and clarification',[g('Greater wormwood',125),g('Angelica root',60),g('Blessed thistle',125),g('Lungwort',125),g('Speedwell',125),g('Rhubarb',30),g('Red cinchona bark',230),g('Powdered orris root',250),l('Bitter orange peel tincture','0.25'),l('Madeira wine',92),l('Grape syrup',3),l('Cognac',5),I('Isinglass','Amount unspecified')],['The historical recipe specifies three days of maceration, followed by decanting and clarification with isinglass.','After eight days of rest, decant and clarify a second time.'])
 ]});
 add('c667-249',{status:'Source limitation',evidence:evidence('pp. 667–668'),yield:'100 L (stated)',note:'Castoldi gives 85 L of Marsala, unlike Strucchi’s 81 L variant. The extract composition and clarification duration are not specified.',stages:[
  S('Sweetening and blending',[...sugarWater(10,10),vermouthExtract(3),l('Marsala wine',85)],['Dissolve the sugar in the water. Combine with the vermouth extract and Marsala.','Clarify and filter as for ordinary vermouth.'])
 ]});
 add('c668-250',{status:'Source limitation',evidence:evidence('p. 668'),yield:'100 L (stated)',note:'The listed measured liquids total 100.5 L before clarification. The source does not specify the composition of the prepared vermouth extract or base vermouth.',stages:[
  S('Vanilla tincture',[kg('Bourbon vanilla, cut into small pieces',1),l('Alcohol, 95°',10)],['Macerate the cut vanilla in the alcohol for 15 days.']),
  S('Sugar syrup',sugarWater(8,8),['Dissolve the sugar in the water to obtain 13 L of syrup (stated).']),
  S('Finished vermouth',[l('Sugar syrup',13),l('Vanilla tincture',1.5),l('Alcohol, 95°',1.5),vermouthExtract('0.5'),l(base,84),I('Terra di Lebrija (historical mineral clarifier)','150–200','g')],['Combine the syrup, vanilla tincture, additional alcohol, vermouth extract and prepared vermouth.','The historical formula calls for mineral clarification and filtration after several days.'])
 ]});
 add('c668-251',{status:'Source limitation',evidence:evidence('p. 668'),note:'The vanilla stock is given as 100 g vanilla per 1 L absolute alcohol; the finish requires 1.5 L. The extraction time, recovered stock volume, additional alcohol strength and final yield are unspecified.',stages:[
  S('Vanilla spirit stock (original ratio)',[g('Fine vanilla, cut into small pieces',100),l('Absolute alcohol',1)],['The source specifies the stock ratio but does not state a maceration time.']),
  S('Finished vermouth',[l('Prepared wine-based vermouth',96),kg('Pure sugar',6.5),l('Alcohol',1.5,'Strength unspecified'),l('Prepared vanilla spirit',1.5)],['Combine the prepared vermouth, sugar, alcohol and vanilla spirit. The source gives no separate resting or clarification instructions.'])
 ]});
}
