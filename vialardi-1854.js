// Giovanni Vialardi, Trattato di cucina (1854), printed pp. 571–573, 577.
// PDF page numbers are printed page numbers plus 67.
const vialardiPDF='https://www.mori.bz.it/gastronomia/Vialardi%20-Trattato%20Di%20Cucina%20-%201854.pdf';
function vialardiRecord(id,page,title,english,category,style,ingredients,method,basis,related){
 const url=vialardiPDF+'#page='+(page+67);
 appendAuditRecord({id,book:'Vialardi',year:'1854',page:String(page),title,english,category,method:'Maceration',status:'Reference only',url},
 {ingredients,method:method+' Historical reference only. Degree readings are retained as printed and are not modern alcohol percentages. No home adaptation has been validated.',url,verification:'Checked against the 1854 scan, printed p. '+page+'.'},
 {style,kind:'Historical formula',category,basis});
 if(related)classificationAudit[id].related=related;
}
vialardiRecord('v571-amaro-inglese',571,'Amaro inglese','English bitter','Amaro','Aromatic',
 ['Wine spirit: 0.4 L','Theriac: 15 g','Rhubarb: 2 g','Cinnamon: 5 g','Quassia wood: 5 g','Socotrine aloe: 0.04 g','White sugar: 2 kg','Water: 0.8 L','Wine spirit at 24 degrees: 1 L'],
 'Macerate for eight days, shaking occasionally. Remove botanicals, add sugar dissolved in water and the remaining spirit, then filter.',
 'Named English bitter with cinnamon, quassia and rhubarb. Theriac and aloe make this unsuitable for direct home replication. The shared name with later formulas does not establish identity.');
vialardiRecord('v571-anticibo',571,'Anticibo','Anticibo aperitif','Aromatized wine','Aromatized wine',
 ['Wine spirit at 34 degrees: 0.5 L','Nutmeg: 10 g','Angelica root: 10 g','Quassia wood: 10 g','Bitter cinchona: 10 g','Cedro peel: 10 g','Aloe: 2 g','Syrup: 0.5 L (400 g sugar and 200 g water in the source)','White or red wine: 1.5 L'],
 'Macerate the botanicals in spirit for eight days, filter, then blend with cold syrup and wine. The source continues on p. 572.',
 'Wine is the largest liquid addition. The source calls it Anticibo and allows white or red wine; it does not call it vermouth.');
vialardiRecord('v573-elixir-lunga-vita',573,'Elixir di lunga vita','Elixir of long life','Elixir','Herbal elixir',
 ['Wine spirit at 32 degrees: 2 L','Socotrine aloe: 10 g','Rhubarb: 10 g','Cloves: 4 g','Cinnamon: 4 g','Cedro peel: 10 g','Cinchona: 15 g','Theriac: 10 g','Sugar: 1.5 kg','Water: 1 L'],
 'Macerate for six days, shaking daily. Dissolve sugar in water, combine with the strained infusion and filter through paper.',
 'Named elixir with mixed bitter roots, bark and spices. Theriac and aloe make direct replication unsuitable.',
 [{style:'China elixir',kind:'Botanical relation',reason:'Cinchona is present alongside rhubarb, aloe and theriac; the mixed formula is primarily classified as a herbal elixir.'}]);
vialardiRecord('v577-vermouth',577,'Vermouth','Vermouth','Vermouth','Herbal vermouth',
 ['Quassia wood: 10 g','Genzianella: 10 g','Cinchona: 10 g','Lesser centaury: 10 g','Sweet wormwood flowering tops: 10 g','Cedro peel: 10 g','Elderflowers: 10 g','Juniper berries: 6 g','Angelica root: 6 g','Cloves: 4 g','Cinnamon: 4 g','Nutmeg: 4 g','Pepper: 4 g','Good full-bodied white wine: 5 L'],
 'Coarsely crush the botanicals, macerate in white wine for ten days, agitate occasionally, remove solids and filter. No added sugar or spirit is explicitly specified.',
 'Wormwood and mixed herbs are central to the named vermouth. The source does not establish sweetness or fortification, so no dry or sweet designation is assigned.');
vialardiRecord('v577-vocta',577,'Vocta','Vocta bitter','Bitters','Herbal bitters',
 ['Wine spirit at 22 degrees: 1 L','Quassia wood: 6 g','Gentian: 1 g','Very thin zest of two oranges'],
 'Macerate for eight days and filter. No sugar is specified.',
 'A bitter spirit infusion with orange and gentian. The source does not call it amaro or establish a finished sweetened liqueur. Its title alone does not establish equivalence with Rossi’s Vokta.');
