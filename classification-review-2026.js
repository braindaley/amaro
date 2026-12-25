// Full review of recipe styles against their source title, formula and named stocks.
const styleReviewCorrections=[
 ['c576-22','Undetermined','Amaro','The Dutch formula lists fernambuco wood, calamus and aloe with a small amount of bitter orange. Its citrus style was unsupported by the printed balance.'],
 ['c576-25','Kräuterlikör','Amaro','The stomachic formula is a mixed bitter root and herb recipe. Orange peel is secondary to gentian, galangal, angelica, ginger, wormwood and other bitter herbs.'],
 ['c601-87','Undetermined','Amaro','The formula uses an English bitter essence whose three documented source variants differ. The selected variant is unknown, so its citrus profile cannot be established.'],
 ['c670-259','Chinato','Aromatized wine','Both cinchona barks together outweigh cacao in the wine formula. Chinato better reflects the documented wine and cinchona combination.'],
 ['rf-539-carpasi','Undetermined','Amaro','The finished formula cites a special extract by page only. Its botanical composition and match to a specific indexed stock have not been established.'],
 ['rf-539-erbe1','Kräuterlikör','Amaro','The source explicitly identifies this as an herbal bitter. Its cited extract is an herbal stock series, and the finished proportions are otherwise not disclosed.'],
 ['rf-539-erbe2','Kräuterlikör','Amaro','The formula is led by mixed bitter herbs and roots. Citrus and warm spice are supporting ingredients.'],
 ['rf-543-stomatico','Kräuterlikör','Amaro','The formula is led by centaury, grains of paradise, blessed thistle and wormwood, with additional bitter roots.'],
 ['rf-544-malakoff1','Kräuterlikör','Amaro','The formula is led by galangal, lemon balm, orris and angelica with other herbs and roots.'],
 ['rf-545-olandese1','Undetermined','Amaro','Fernambuco wood, aloe and calamus do not establish a narrower style. Bitter orange is not predominant.'],
 ['rf-546-olandese2','Kräuterlikör','Amaro','The formula combines gentian and bitter orange with a broader mix of herbs, roots and spice.'],
 ['rf-547-stomatico1','Kräuterlikör','Amaro','Cinchona is one of many bitter botanicals and is not the dominant ingredient. The overall formula is a mixed herbal and root bitter.'],
 ['rf-549-riga','Kräuterlikör','Amaro','The formula is led by roots and herbs including zedoary, calamus, galangal, angelica and gentian.'],
 ['rf-549-germania','Kräuterlikör','Amaro','Wormwood and bitter herbs and roots lead the formula. Citrus peel is secondary.'],
 ['rf-550-boonekamp','Kräuterlikör','Amaro','The formula centers on licorice, aloe, orris, galangal and gentian, with other bitter herbs and roots.'],
 ['re-568-boonekamp1','Kräuterlikör','Amaro','This Boonekamp formula combines bitter roots and herbs. The essence list does not indicate a single defining citrus or spice profile.'],
 ['re-568-boonekamp2','Kräuterlikör','Amaro','This Boonekamp formula combines bitter roots and herbs. Citrus and warm spice are supporting notes.'],
 ['re-570-liquore','Undetermined','Other liqueur','The source calls this a stomachic liqueur. It supplies no evidence for a specific amaro style.'],
 ['re-571-stomatico','Undetermined','Other liqueur','The source calls this a bitter stomachic liqueur. The formula does not establish a narrower amaro style.']
];
for(const [id,style,category,basis] of styleReviewCorrections)
 updateRecordClassification(id,style,category,'Historical formula',basis);
