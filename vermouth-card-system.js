// Vermouth card reference supplied for this notebook. Internal style keys remain stable.
const vermouthCards = [
 ['Sweet red','Rosso','Classic (Spice & Cacao)','Rosso (Sweet)','Sweet aromatic vermouth with warm spice and cacao accents.','Cocchi Storico Vermouth di Torino, Cinzano Rosso, Martini & Rossi Rosso, Contratto Rosso','Deep mahogany, dark amber or ruby-brown','14.5–17% (usually 15–16%)','130–160 g/L'],
 ['Vanilla','Vanigliato','Vanigliato','Rosso (Sweet)','Vanilla is a prominent aromatic accent.','Carpano Antica Formula, Vermouth del Professore Rosso','Rich reddish-amber to dark mahogany','16–18%','150–180 g/L'],
 ['Bitter / Americano','Amaro / Chinato','Amaro / Chinato','Rosso (Sweet)','Bitter aromatic vermouth, often with cinchona or gentian accents.','Carpano Punt e Mes, Cocchi Dopo Teatro, Mancino Chinato','Dark brown to deep reddish-amber','16–17.5%','130–160 g/L; bitterness can mask sweetness'],
 ['Sweet white','Bianco','Classic (Floral & Citrus)','Bianco','Pale sweet vermouth with floral and citrus accents.','Martini & Rossi Bianco, Cinzano Bianco, Contratto Bianco, Carpano Bianco','Clear to pale straw yellow','14.5–16.5%','120–160 g/L'],
 ['Ambrato','Ambrato','Ambrato (Aged / Oxidized)','Bianco','Golden, sometimes aged or oxidized, white vermouth.','Martini Riserva Speciale Ambrato, Mancino Bianco Ambrato','Golden yellow to light amber','16–18%','90–150 g/L'],
 ['Rosé','Rosato','Rosato (Rosé)','Rosato (Rosé)','Pink vermouth with floral and fruit accents.','Martini & Rossi Rosato, Cinzano Rosé, Mancino Sakura','Pale pink to copper-orange rosé','14.5–15%','130–150 g/L'],
 ['Dry','Secco','Secco (Dry)','Secco (Dry)','Dry herbal and citrus-led vermouth.','Carpano Dry, Cinzano Dry, Contratto Dry','Clear to very pale green-gold','16–18%','Under 50 g/L'],
 ['Extra dry','Extra Secco','Extra Secco (Extra Dry)','Extra Secco (Extra Dry)','Very dry, pale aromatic vermouth.','Martini & Rossi Extra Dry, Cinzano Extra Dry, Mancino Secco','Crystal clear to very pale straw','15–18%','Under 30 g/L'],
 ['Barrel-aged','Barrel-Aged','Barrel-Aged','Specialty / Riserva','Vermouth with documented barrel maturation.','Limited oak-aged releases, where confirmed','Deep golden amber to dark chestnut','16–18%','120–160 g/L'],
 ['Contemporary infusions','Contemporary Infusions','Contemporary Infusions','Specialty / Riserva','Specialty vermouth with distinctive added infusions.','Mancino Kopi, balsamic- or truffle-infused vermouths','Varies from espresso brown to pale gold','16–18%','120–180 g/L']
];
const vermouthCardByKey=Object.fromEntries(vermouthCards.map(c=>[c[0],c]));
for(const c of vermouthCards){
 vermouthDisplayLabels[c[0]]=c[1];
 const row=guide.find(g=>g[0]===c[0]);
 if(row){row[2]=c[4];row[3]=c[5]}
 else guide.push([c[0],'Vermouth',c[4],c[5]]);
}
vermouthDisplayLabels['Specialty wine']='Historical wine-base variants';
// Keep historical named-wine formulas distinct from evidence of barrel aging or infusions.
for(const g of guide)if(g[0]==='Specialty wine')g[2]='Historical vermouths named for a wine such as Barolo, Marsala or Madeira. Aging and infusion are not implied.';
for(const rec of historicalCatalog){
 const a=classificationAudit[rec.id];
 if(a?.style==='Cacao and spice'){
  a.style='Sweet red';
  a.basis='Provisional Rosso classic comparison based on the spice liqueur addition. Cacao, red color and finished sweetness are not documented.';
 }
}
recipeStyles.cocchi='Sweet red';
for(const rec of historicalCatalog){
 const a=classificationAudit[rec.id];
 if(a?.related)a.related=a.related.filter(m=>m.style!=='Cacao and spice');
}
const oldCacaoIndex=guide.findIndex(g=>g[0]==='Cacao and spice');
if(oldCacaoIndex>=0)guide.splice(oldCacaoIndex,1);
delete styleGapNotes['Cacao and spice'];
for(const d of discoveries)if(d.style==='Cacao and spice')d.style='Sweet red';
const oldReferenceFieldsHTML=referenceFieldsHTML;
referenceFieldsHTML=function(style){
 const c=vermouthCardByKey[style];
 if(!c)return oldReferenceFieldsHTML(style);
 return '<dl class="style-card-profile reference-fields">'+[
 ['Bittered liqueur type','Vermouth · '+c[3]],['Examples',c[5]],['Color',c[6]],
 ['Alcohol by volume',c[7]],['Sweetness',c[8]]
 ].map(([k,v])=>'<div><dt>'+safeHTML(k)+'</dt><dd>'+safeHTML(v)+'</dd></div>').join('')+'</dl>';
};
