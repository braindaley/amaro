// Recipe-specific directions transcribed in substance from the original six-recipe notebook.
// No changes to the original ingredient rows.
const homeProfiles={
 cynar:{family:'Spirit-based amaro',style:'Carciofo',bitter:'Medium',sweet:'Bittersweet',window:'5–10 days',vodka:155,sugar:60,caramel:'amber caramel',target:'Earthy artichoke and woody roots, rounded caramel and a touch of cocoa.'},
 averna:{family:'Spirit-based amaro',style:'Cola',bitter:'Medium',sweet:'Rich / sweet',window:'5–10 days',vodka:272,sugar:65,caramel:'deep amber caramel (not burnt)',target:'Full-bodied orange, soft roots, vanilla and a rich caramel finish.'},
 ramazzotti:{family:'Spirit-based amaro',style:'Felsina',bitter:'Medium',sweet:'Rich / sweet',window:'5–7 days',vodka:280,sugar:65,caramel:'amber caramel',target:'Sweet orange, anise and warm spice with a subtle floral finish.'},
 alpine:{family:'Spirit-based amaro',style:'Alpine',bitter:'Medium–high',sweet:'Less sweet',window:'3–7 days',vodka:206,sugar:42,caramel:'light syrup, not caramel',target:'Forest herbs, juniper and roots, with mint and rosemary secondary.'},
 cocchi:{family:'Wine-based aromatized wine',style:'Sweet red / cacao and spice',bitter:'Medium',sweet:'Sweet',vodka:64,sugar:45,target:'Dark cacao and orange, warming spices and restrained herbal bitterness.'},
 carpano:{family:'Wine-based aromatized wine',style:'Sweet red / vanilla',bitter:'Low–medium',sweet:'Sweet / rounded',vodka:64,sugar:49,target:'Vanilla, dried fig, caramel and orange.'}
};
function syrupStep(p){
 return p.caramel==='light syrup, not caramel'?'Dissolve the '+p.sugar+' g sugar in a small amount of warm drinking water (begin with 20–30 ml). Cool completely.':'For '+p.caramel+', heat about half of the '+p.sugar+' g sugar with a small splash of water until amber; remove from the heat and carefully add a little hot water (it may sputter). Dissolve the remaining sugar; use only enough water to make a pourable syrup. Let cool fully before mixing with alcohol.';
}
function homeSteps(x){
 const p=homeProfiles[x.id],v=x.id==='cocchi'||x.id==='carpano';
 const prep='Wash and sanitize the jars, bottles, caps and utensils. Use sound food-grade dried botanicals, a 0.01 g scale, a measuring cylinder, a fine sieve and coffee filter. Lightly crush whole spices and juniper, split vanilla where used, and weigh all ingredients in the original column.';
 if(!v)return [prep,'Measure '+p.vodka+' ml of 40% vodka. Reserve 20 ml in a small jar for the recipe’s gentian; combine all other botanicals from the original column with the remaining '+(p.vodka-20)+' ml in another jar. Keep solids submerged, seal and label both; refrigerate.',
 'Taste small diluted samples after '+(x.id==='alpine'?'2–3':'3')+' days, then as needed. Typical infusion: '+p.window+'. '+({cynar:'Watch the earthy bitterness and cacao.',averna:'Watch orange and spice intensity.',ramazzotti:'Anise and clove can dominate; strain earlier if necessary.',alpine:'Mint and rosemary extract strongly; stop before a menthol-heavy flavor.'}[x.id])+' Strain each jar separately through a sieve and then a coffee filter.',
 'Blend gentian tincture into the main extract gradually to taste. Measure the combined liquid and replenish losses with fresh 40% vodka to exactly '+p.vodka+' ml retained extract. Keep unused tincture separately, labeled and refrigerated.',syrupStep(p),
 'Stir the completely cooled syrup into the retained extract. Add filtered drinking water gradually until the total finished liquid is exactly 375 ml. Do not calculate water by simple volume subtraction; sugar adds volume.',
 'Transfer to a clean 375 ml bottle, label and refrigerate. Rest '+(x.id==='cynar'||x.id==='averna'?'about 2 weeks':'1–2 weeks')+' for flavor integration. This recipe has not been validated for room-temperature storage. Estimate strength from retained vodka × 0.40 ÷ 375; actual alcohol varies with losses.'];
 return [prep,'Measure 64 ml of 40% vodka. Put the gentian in 15 ml; place every other botanical from the original column (except figs, if applicable) in the remaining 49 ml. Seal and refrigerate both jars. Taste diluted samples after 3–5 days, extending if necessary; strain each separately through a sieve and coffee filter.',
 'Blend the gentian tincture gradually into the main extract to taste, then add fresh 40% vodka to restore 64 ml retained extract. Label and refrigerate any unused tincture.',
 ...(x.id==='carpano'?['Chop the 7.5 g dried figs. In a clean sealed jar, steep them in a portion of the dry Pinot Grigio in the refrigerator for about 24 hours. Strain, discard figs and combine this wine with the rest of the wine.']:[]),
 syrupStep({...p,caramel:'amber caramel'}),
 'Measure about 240 ml of the '+(x.id==='carpano'?'fig-infused and plain wine mixture':'dry Pinot Grigio')+' initially, then add the 64 ml extract and cooled syrup. Stir and add more wine until the total volume is exactly 375 ml. The original approximate wine amount is 281 ml; actual quantity may be lower because of sugar and syrup volume. Do not add more water.',
 'Bottle, label and refrigerate immediately. Rest about one week for flavor integration. Aim to finish within 1–3 weeks for best quality; home shelf life has not been validated. Estimate alcohol from actual retained vodka and wine volumes and their labeled strengths.'];
}
function homePanel(x){const h=safeHTML;return '<div class="recipe-note home-method"><h3>Make our original 375 ml batch</h3>'+profileHTML(classifyHome(x))+'<p class="note-status">Wine-based originals omit raw wormwood and are vermouth-style aromatized wines.</p><ol>'+homeSteps(x).map(t=>'<li>'+h(t)+'</li>').join('')+'</ol></div>'}
const styleProfiles={
 'Aperitivo':['Spirit-based bitter','Bright citrus and gentle herbs','Low–medium','Moderate–sweet','Varies'],
 'Citrus':['Spirit-based amaro','Orange, lemon and aromatic herbs','Low–medium','Moderate–sweet','Varies'],
 'Génépy':['Spirit-based herbal liqueur','Alpine herbs, floral and grassy','Low–medium','Variable','Varies'],
 'Alpine':['Spirit-based amaro','Forest herbs, roots, juniper','Medium–high','Low–moderate','Varies'],
 'Fernet':['Spirit-based amaro','Intense roots, mint, medicinal herbs','High','Low–moderate','Varies'],
 'Kräuterlikör':['Spirit-based herbal liqueur','Mixed herbs, roots and spice','Variable','Variable','Varies'],
 'Sweet':['Spirit-based amaro','Rounded, soft botanicals','Low–medium','High','Varies'],
 'Aromatic':['Spirit-based amaro','Mixed spice and herbs','Variable','Variable','Varies'],
 'Cola':['Spirit-based amaro','Caramel, orange, warm spices','Medium','Moderate–high','Varies'],
 'Felsina':['Spirit-based amaro','Historic orange and aromatic roots','Variable','Variable','Varies'],
 'Carciofo':['Spirit-based amaro','Artichoke, roots and earthy herbs','Medium–high','Variable','Varies'],
 'China':['Spirit-based bitter','Cinchona and bitter roots','High','Variable','Varies'],
 'Rabarbaro':['Spirit-based amaro','Rhubarb root, earthy and smoky','Medium–high','Variable','Varies'],
 'Tartufo':['Spirit-based amaro','Truffle and earthy notes','Variable','Variable','Varies'],
 'Sweet red':['Wine-based aromatized wine','Herbal, caramel and spice','Variable','High','Varies by formula'],
 'Cacao and spice':['Wine-based aromatized wine','Cacao, citrus, warm spices','Medium','High','Varies by formula'],
 'Vanilla':['Wine-based aromatized wine','Vanilla, rounded aromatic notes','Low–medium','High','Varies by formula'],
 'Bitter / Americano':['Wine-based aromatized wine','Pronounced bitter accents','High','Variable','Varies by formula'],
 'Sweet white':['Wine-based aromatized wine','Pale, floral and aromatic','Low–medium','High','Varies by formula'],
 'Dry':['Wine-based aromatized wine','Herbal, dry and citrus','Variable','Low','Varies by formula'],
 'Extra dry':['Wine-based aromatized wine','Herbal and crisp','Variable','Very low','Varies by formula'],
 'Rosé':['Wine-based aromatized wine','Floral, fruit and herbs','Variable','Variable','Varies by formula'],
 'Specialty wine':['Wine-based aromatized wine','Depends on named base wine','Variable','Variable','Varies by formula'],
 'Chinato':['Wine-based aromatized wine','Cinchona and bitter spice','High','Variable','Varies by formula'],
 'Botanical extract':['Preparation','Concentrated botanicals','Not rated','Not rated','Stock strength varies'],
 'Syrup':['Preparation','Sweetening stock','Not rated','Sweet','Not alcoholic'],
 'Vermouth (unspecified)':['Wine-based aromatized wine','Varies by formula','Variable','Variable','Varies by formula'],
 'Aromatized wine':['Wine-based aromatized wine','Varies by formula','Variable','Variable','Varies by formula'],
 'Elixir':['Elixir','Varies by formula','Variable','Variable','Varies'],
 'Bitters':['Bitters','Varies by formula','Variable','Variable','Varies'],
 'Chinato vermouth':['Wine-based aromatized wine','Cinchona and bitter spice','High','Variable','Varies by formula'],
 'Herbal vermouth':['Wine-based aromatized wine','Herbs and roots','Variable','Variable','Varies by formula'],
 'Aromatic vermouth':['Wine-based aromatized wine','Warm spices and herbs','Variable','Variable','Varies by formula'],
 'Citrus vermouth':['Wine-based aromatized wine','Citrus peel and herbs','Variable','Variable','Varies by formula'],
 'Sparkling vermouth':['Wine-based aromatized wine','Carbonated aromatized wine','Variable','Variable','Varies by formula'],
 'China elixir':['Elixir','Cinchona and bitter roots','High','Variable','Varies'],
 'Rabarbaro elixir':['Elixir','Rhubarb and earthy roots','Variable','Variable','Varies'],
 'Fernet elixir':['Elixir','Bitter roots and aromatic herbs','High','Variable','Varies'],
 'Citrus elixir':['Elixir','Citrus and herbs','Variable','Variable','Varies'],
 'Aromatic elixir':['Elixir','Warm spice and herbs','Variable','Variable','Varies'],
 'Herbal elixir':['Elixir','Mixed bitter herbs and roots','Variable','Variable','Varies'],
 'Citrus bitters':['Bitters','Citrus peel and bitter herbs','Variable','Variable','Varies'],
 'Herbal bitters':['Bitters','Mixed bitter herbs and roots','Variable','Variable','Varies'],
 'Aromatic bitters':['Bitters','Aromatic spices and herbs','Variable','Variable','Varies'],
 'Undetermined':['Undetermined','Not yet assessed','Unknown','Unknown','Unknown']
};
function styleProfileHTML(style){const p=styleProfiles[style]||styleProfiles.Undetermined;return '<dl class="style-profile">'+['Family','Flavor','Bitterness','Sweetness','Alcohol'].map((k,i)=>'<div><dt>'+k+'</dt><dd>'+safeHTML(p[i])+'</dd></div>').join('')+'</dl>'}
const historicalMethods={
 oliviero:'The author describes direct maceration of the botanicals in white wine, followed by decanting, historical fining and a 15-day rest. The OCR of the initial infusion duration is unclear and requires checking the scan. The book lists optional bitter-almond tincture or cognac. Historical reference only; this is not a food-safe home recipe.',
 common:'The author specifies a ten-day maceration in the listed 60% spirit, followed by straining. For the historical finish, a separate fernambuco wood decoction is listed for color, followed by a syrup made from the listed sugar and water. No finished volume is given. Coloring is retained for provenance only, not recommended for home use.',
 alpine:'The source gives a two-stage stock: five days of spirit maceration, decanting, then an eight-day water extraction of the same solids; combine and filter. The separate finished drink uses 1.2 L of the stock, 5.8 L of 90% spirit, 12 L water and 2 kg sugar. The printed yield is 20 L at 30% alcohol. These are historical quantities, not a home formulation.',
 italia:'Sala describes a ten-day infusion in 15 L of the listed spirit and 2 L of water, agitated daily. The infusion is pressure-strained; remaining spirit and honey dissolved in remaining water are combined with it. The source calls for light saffron coloring and filtration. Final volume and spirit strength are not stated.',
 felsina:'The printed procedure uses half the listed spirit for an eight-day infusion of crushed botanicals; the tamarind extract is first dissolved in water and added. Afterward the sugar is dissolved in water, all components are combined and filtered, and caramel coloring is specified. The theriac and tamarind preparations are not defined here; historical reference only.',
 garibaldi:'The printed method calls for eight days in half the specified spirit, followed by straining, dissolving sugar in the water, adding the remaining spirit and strained infusion, mixing and filtering. Red coloring is specified without a quantity.',
 confort:'The source specifies an eight-day infusion in the listed spirit, followed by straining and blending with sugar dissolved in the water. Brown caramel coloring is listed without quantity.',
 torino2:'The source separates the bitter and aromatic stocks, each in 3 L spirit and 1 L water, with ten days of daily agitation. After pressing and combining, it describes a sweet white wine base, with sugar and glucose dissolved in 2 L drawn from the listed 30 L water. The extracts are dosed gradually to taste, then the author specifies adjustment to 15 degrees on the alcoholometer and refers back to the previous clarification and resting procedure. Actual dose and spirit strength are absent.',
 torino3:'The first stock uses the listed spirit and water for ten days with daily agitation. The drained solids are then extracted for ten more days in 10 L white wine, also with daily agitation. The pressed second liquid and first extract are combined. The base contains the listed sweet white wine, water, sugar, glucose and spirit; the extract is gradually dosed to taste. The preceding formula supplies the clarification procedure. Final extract dose and spirit strength are not stated.',
 vanillaC:'The source describes a separate vanilla tincture prepared for 15 days, then mixing the sugar syrup, vanilla tincture, additional spirit, vermouth extract and ordinary vermouth. It specifies historical mineral clarification and filtration after settling. The nominal yield is 100 L; the extract and ordinary vermouth are separate preparations. See the home adaptation in Discoveries.',
 vanillaS:'Strucchi’s original page describes the vanilla tincture, 15-day infusion and subsequent blending with syrup, spirit, ordinary vermouth and extract. The syrup is stated to yield 13 L. The botanical composition of the finished vermouth and extract is unspecified. See the labeled substitute preparations in Discoveries.',
 felsinaC:'This compact Castoldi entry lists a formula but has no separate procedure on the page. The sugar character is ambiguous in the available scan transcription. Do not infer the figure or import Sala’s method as Castoldi’s.'
};
function compareFor(r){return Object.entries(historicFormulas).find(([,f])=>f.id===r.id)}
function historicalAudit(r,f,key){if(r.book==='Sala')return 'Checked against the digitized printed edition; ingredient quantities and stated procedure reviewed. Missing dose, compound formula or solvent strength remains explicit.';if(key==='vanillaS')return 'Checked against the supplied Google Books EPUB, including the original specialty-formula table on page 95.';return 'Checked against searchable scan-page transcription; uncertain OCR figures remain explicitly marked. Visual verification is pending where noted.'}
function comparisonReader(r,f,key){return '<div class="reader-detail"><h3>Historical formula: '+safeHTML(f.name)+'</h3><p>'+safeHTML(f.note)+'</p><table><thead><tr><th>Ingredient or preparation</th><th>Original quantity (375 ml proportional where shown)</th></tr></thead><tbody>'+Object.entries(f.rows).map(([k,v])=>'<tr><td>'+safeHTML(k)+'</td><td>'+safeHTML(v)+'</td></tr>').join('')+'</tbody></table><h3>Historical production procedure</h3><p>'+safeHTML(historicalMethods[key]||'Procedure pending verification.')+'</p><p class="note-status">'+safeHTML(historicalAudit(r,f,key))+'</p><p class="note-status">Historical reference, not instructions for making an unsafe or unverified home recipe. See independently labeled home adaptations.</p></div>'}
