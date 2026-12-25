// Rossi 1904, original page images checked via the Parma scan.
// Quantities without explicit units remain as printed, avoiding inferred conversions.
function scanStock(id,page,title,items,method){
 const url=rossiURL(page);
 appendAuditRecord({id:'rscan-'+id,book:'Rossi',year:'1904',page:String(page),title,english:title+' · source preparation',category:'Preparation',method:'Maceration',status:'Reference only',url},
 {ingredients:items.split('|'),method:method+' Historical preparation only. Unqualified figures are transcribed as printed. No home adaptation has been validated.',url,verification:'Visually checked against the Parma 1904 scan, printed p. '+page+'.'},
 {style:'Botanical extract',category:'Preparation',kind:'Supporting preparation',basis:'Named preparation in Rossi’s Preparazioni chapter. A finishing-table blend may reference this stock or a similarly named variant.'});
}
const scannedRossi=[
 ['amburgo1','166–167','Amaro d’Amburgo I','Blessed thistle: 2000|Gentian: 2000|Galangal: 3000|Centaury: 2000|Alcohol 70°: 25 L|Cardamom essence: 15|Cubeb essence: 15|Cinnamon essence: 30|Sweet orange essence: 15|Bitter orange essence: 30|Coriander essence: 30|Alcohol 95° for essences: 1 kg','Add the essences dissolved in alcohol to the botanical preparation.'],
 ['amburgo2','167','Amaro d’Amburgo II','Gocce d’Amburgo extract: 5 L|Vescovo extract: 1 L|Spanish bitter essence: 15 g|Alcohol 95° for essence: 1 L','Blend the extracts and add the dissolved essence.'],
 ['carlsbad','171–172','Amaro di Carlsbad','Orange peel, cleaned: 570|Buckbean: 470|Cassia lignea: 375|Cinnamon: 245|Cloves: 225|Wormwood leaves: 200|Angelica: 160|Mullein flowers: 375|Tansy: 185|Alcohol 70°: 36 L|Clove essence: 65|Cinnamon essence: 65|Angelica essence: 30','Macerate eight days, decant, add the essences, agitate and filter.'],
 ['haftmam','179–180','Amaro di Haftmam','Calamus: 500|Lavender flowers: 250|Zedoary: 250|Galangal: 375|Sage: 250|Rosemary: 250|Cinnamon flowers: 500|Nutmeg: 375|Cloves: 375|Chamomile: 250|Powdered sugar: 500|Alcohol 75°: 20 L','The finishing table spells the name Haftmann. Sugar appears in this preparation itself.'],
 ['inglese1','180','Amaro inglese I','Calamus: 1500|Galangal: 1500|Oranges: 3000|Orange peel: 1500|Cloves: 330|Nutmeg: 330|Quassia wood: 3000|Alcohol 70°: 23 L|English bitter essence: 500 g|Alcohol 95° for essence: 1 L','Add the English bitter essence dissolved in alcohol.'],
 ['inglese2','180–181','Amaro inglese II','Immature oranges: 60|Galangal: 60|Calamus: 60|Gentian: 60|White cinnamon: 60|Ceylon cinnamon: 125|Cardamom: 125|Orange peel: 500|Lemon peel: 250|Alcohol 96°: 4 L|Water: 2 L','Digest for eight days.'],
 ['inglese3','181','Amaro inglese III','Orange peel: 100|Wormwood: 40|Blessed thistle: 30|Centaury: 30|Angelica root: 30|Cinnamon: 30|Orris: 30|Gentian: 25|Coriander: 15|Mace: 10|Cardamom: 5|Alcohol 90°: 1500|Water: 800','Botanical preparation listed without a separate duration.'],
 ['inglese4','181','Amaro inglese IV','Royal bitter extract: 7500|Hamburg drops extract: 4365|Orris tincture: 300|Spice essence: 75|Green anise essence: 8|Absolute alcohol: 1 L','Dissolve the essences separately in alcohol and combine the two solutions.'],
 ['inglese5','182','Amaro inglese V','Centaury: 40|Blessed thistle: 40|Wormwood: 40|Grains of paradise: 40|Orange peel: 30|Immature oranges: 30|Cloves: 30|Calamus: 30|Florentine orris: 30|Gentian: 30|Cinchona: 30|Ginger: 30|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II.'],
 ['italiano1','182','Amaro italiano I','Wormwood: 30|Cardamom seeds: 4|Angelica seeds: 8|Orange peel: 8|Angelica root: 12|Cinchona bark: 16|Galangal root: 25|Bitter orange peel: 15|Sandalwood: 20|Orris root: 25|Gentian root: 40|Calamus: 40|Alcohol 96°: 1600|Water: 600','Digest for fifteen days.'],
 ['italiano2','183','Amaro italiano II','Juniper essence: 8|Clove essence: 8|Angelica essence: 8|Calamus essence: 4|Fennel essence: 4|Cinnamon essence: 4|Lavender essence: 4|Wormwood essence: 2|Orange essence: 16|Alcohol 95°: 1000','Essence-based alternative.'],
 ['olandese1','184','Amaro olandese I','Gentian: 2000|Aloe: 500|Orange peel: 500|Saffron: 125|Alcohol 60°: 25 L','Named botanical preparation.'],
 ['olandese2','184','Amaro olandese II','Fine bitter essence: 24|Calamus essence: 10|Orange essence: 10|Wormwood essence: 10|Cinnamon essence: 4|Alcohol 95°: 1000','Essence-based alternative.'],
 ['polacco','184–185','Amaro polacco','Cinnamon: 500|Cloves: 500|Green anise: 500|Lungwort: 500|Fennel: 500|Galangal: 500|Rosemary: 500|Spearmint: 500|Alcohol 60°: 20 L','Named botanical preparation.'],
 ['reale1','185','Amaro reale I','Dr. Mampe drops extract: 1 L|Liquore caccia extract: 1 L','Blend the two named extracts.'],
 ['reale2','185','Amaro reale II','Dr. Mampe drops extract: 3000|Ginger extract: 1500|Cinchona bitter extract: 1000|Cinnamon extract: 125|Clove extract: 125','Blend the named extracts.'],
 ['reale3','185','Amaro reale III','Centaury leaves: 500 g|Quassia shavings: 125 g|Alcohol 75°: 1000','Named botanical preparation.'],
 ['rosa','185–186','Amaro rosa','Cloves: 200|Star anise: 330|Galangal: 330|Ginger: 330|Cardamom: 330|Cassia lignea: 750|Orange peel: 1500|Alcohol 75°: 15 L|Rose essence: 5 g','Add rose essence dissolved in absolute alcohol after maceration.'],
 ['spagnolo1','186','Amaro spagnolo I','Wormwood: 750|Calamus: 750|Centaury: 750|Elecampane: 375|Orris: 375|Polypody: 375|Blessed thistle: 375|Allspice: 125|Alcohol 70°: 20 L','Named botanical preparation.'],
 ['spagnolo2','186','Amaro spagnolo II','Lemon peel: 400|Orange peel: 1000|Juniper: 400|Cumin: 400|Galangal: 200|Cinnamon: 200|Mint: 300|Angelica root: 300|Star anise: 100|Cloves: 50|Nutmeg: 50|Orris: 50|Alcohol 70°: 20 L','Named botanical preparation.'],
 ['spagnolo3','187','Amaro spagnolo III','Wormwood: 50|Calamus: 50|Centaury: 50|Angelica root: 30|Florentine orris: 30|Buckbean: 30|Elecampane: 30|Allspice: 30|Cinnamon: 30|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II.'],
 ['spagnolo4','187','Amaro spagnolo IV','Gentian: 450|Orris: 450|Centaury: 450|Polypody: 450|Calamus: 550|Masterwort: 125|Wormwood: 125|Angelica: 125|Galangal: 250|Elecampane: 250|Blessed thistle: 250|Spearmint: 50|Alcohol 70°: 20 L','Named botanical preparation.'],
 ['spagnolo5','187–188','Amaro spagnolo V','Mace essence: 1|Angelica essence: 1|Coriander essence: 2|Wormwood essence: 2|Cinnamon essence: 3|Calamus essence: 3|Clove essence: 3|Juniper essence: 3|Spearmint essence: 3|Bitter orange essence: 3|Lemon essence: 3|Orange peel essence: 4|Alcohol 95°: 1000','Essence-based alternative.'],
 ['stomatico1','188','Amaro stomatico I','Galangal: 440|Buckbean: 880|Gentian: 1220|Centaury: 50|Quassia wood: 50|Alcohol 60°: 20 L','Named botanical preparation.'],
 ['stomatico2','188–189','Amaro stomatico II','Centaury: 750|Wormwood: 750|Calamus: 750|Elecampane: 375|Angelica: 375|Blessed thistle: 375|Orris: 375|Alcohol 60°: 20 L','Named botanical preparation.'],
 ['stomatico3','189','Amaro stomatico III','Gentian root: 300|Orange peel: 60|Galangal: 60|Cinnamon: 20|Cloves: 20|Immature oranges: 30|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II.'],
 ['turco','190','Amaro turco','Grünewald extract: 2 L|Green stomachic bitter extract: 2 L|Green anise essence: 15|Peppermint essence: 8|Cumin essence: 15|Alcohol 95° for essences: 1 L','Dissolve the three essences in alcohol and blend with the extracts.'],
 ['turingia','190','Amaro di Turingia','Grünewald extract: 6 L|Stettino drops extract: 6 L|Sailors’ bitter extract: 3 L|Liquore caccia extract: 1.5 L','Blend named extracts. Individual stock identities require further verification.'],
 ['westfalia','190–191','Amaro di Westfalia','Green stomachic bitter extract: 12 L|Cinchona bitter extract: 2 L|Vescovo extract: 2 L','Blend named extracts. Green stomachic bitter is not identified with an unqualified stomachic formula.'],
 ['gocce-amburgo1','215','Gocce d’Amburgo I','Galangal: 2500|Ginger: 750|Lauro berries: 750|Cinnamon: 450|Nutmeg: 565|Black pepper: 250|Orris pieces: 225|Spanish pepper: 20|Cloves: 175|Alcohol 70°: 20 L','Macerate eight days. Lauro berries and Spanish pepper retain the source terminology.'],
 ['gocce-amburgo2','216','Gocce d’Amburgo II','Galangal: 2250|Lauro berries: 830|Orris: 140|Ginger: 45|Nutmeg: 45|Cloves: 45|Cinnamon: 625|Ethyl acetate (printed etere acetico): 25|Alcohol 70°: 20 L','Historical alternative containing a solvent. Not suitable for home reproduction.'],
 ['gocce-danzica1','216','Gocce di Danzica I','Aloe: 500|Galangal: 500|Centaury: 500|Zedoary: 500|Oranges: 500|Gentian: 2000|Rhubarb: 300|Saffron: 35|Alcohol 70°: 20 L','Named botanical preparation.'],
 ['gocce-danzica2','216','Gocce di Danzica II','Aloe: 2000|Centaury: 2000|White agaric: 2000|Gentian: 4000|Galangal: 4000|Buckbean: 300|Alcohol 70°: 25 L','Named botanical preparation.'],
 ['gocce-danzica3','217','Gocce di Danzica III','Centaury: 1000|White agaric: 1000|Elecampane: 1000|Calamus: 1000|Buckbean: 2000|Gentian: 2500|Galangal: 2500|Saffron: 60|Alcohol 70°: 30 L|Mint essence: 30 g','Add mint essence dissolved in 95° alcohol after extraction.'],
 ['gocce-danzica4','217','Gocce di Danzica IV','Gentian: 200|Aloe: 50|Centaury: 40|Zedoary: 40|Galangal: 40|Rhubarb: 40|Cascarilla: 40|Immature oranges: 40|Saffron: 2|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II.'],
 ['elisir3','211','Elisir stomatico III','Carob: 200|Bitter orange peel: 100|Iva: 50|Angelica root: 25|Oranges: 25|Gentian: 25|Thyme: 25|Valerian: 15|Wormwood: 15|Cinnamon: 15|Nutmeg: 10|Alcohol 90°: 1600|Water: 800','Named elixir preparation.'],
 ['elisir4','211–212','Elisir stomatico IV','Calamus: 60|Tormentil: 50|Pimpinella: 50|Lemon peel: 30|Gentian root: 30|Colombo root: 30|Zedoary: 30|Galangal: 20|Agaric: 10|Wormwood: 10|Cinnamon: 5|Cardamom: 5|Ginger: 5|Alcohol 60°: 5 L','Named elixir preparation.']
];
for(const [id,page,title,items,method] of scannedRossi)scanStock(id,page,title,items,method);
// Additional numbered variants. The table often cites a starting page rather than a variant.
const additionalRossiStocks=[
 ['breslavia2','171','Amaro di Breslavia II','Calamus root: 400|Wormwood leaves: 325|Spearmint leaves: 325|Angelica root: 325|Cinnamon: 130|Cloves: 130|Juniper berries: 750|Orange peel: 2000|Alcohol 75°: 23 L','Named second botanical preparation.'],
 ['breslavia3','171','Amaro di Breslavia III','Galangal root: 100|Gentian: 60|Blessed thistle: 60|Buckbean: 30|Sassafras wood: 30|Centaury: 60|Quassia: 5|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II. Sassafras makes this archival only.'],
 ['erbe2','176','Amaro di erbe stomatiche II','Cinnamon: 300|Cardamom: 100|Cubeb: 100|Allspice: 100|Mace: 100|Nutmeg: 100|Lavender: 200|Rosemary: 200|Chamomile: 300|Basil: 300|Orris: 375|Calamus: 375|Galangal: 375|Green anise: 375|Lemon peel: 750|Orange peel: 750|Alcohol 70°: 25 L','Second numbered botanical preparation.'],
 ['erbe3','176','Amaro di erbe stomatiche III','Wormwood leaves: 100|Roman chamomile: 100|Peppermint: 100|Spearmint: 100|Star anise: 60|Ginger: 40|Cinnamon: 40|Blessed thistle: 30|Nutmeg: 30|Alcohol 90°: 1000|Water: 1000','Uses the method for Amaro Angostura II.'],
 ['erbe4','177','Amaro di erbe stomatiche IV','Blessed thistle: 35|Buckbean: 35|Centaury: 35|Angelica root: 70|Gentian: 70|Galangal: 70|Orris root: 70|Immature oranges: 70|Wormwood leaves: 70|Dried lemon peel: 200|Dried bitter orange peel: 275|Alcohol 90°: 2 L|Water: 1 L','Digest for ten days.'],
 ['erbe5','177','Amaro di erbe stomatiche V','Lemon essence: 12|Bitter orange essence: 12|Sweet orange essence: 12|Calamus essence: 8|Chamomile essence: 8|Alcohol 95°: 1000','Essence-based alternative.'],
 ['erbe6','177','Amaro di erbe stomatiche VI','Stomachic herbal bitter essence: 50|Alcohol 95°: 1000','Essence-based alternative.'],
];
for(const row of additionalRossiStocks)scanStock(...row);
function replaceRossiStock(id,items,method){
 const d=researchedFormulas[id];d.ingredients=items.split('|');d.method=method+' Historical preparation only. No home adaptation has been validated.';
 d.verification='Visually checked against the Parma 1904 scan.';
}
replaceRossiStock('r173-china2','Yellow cinchona: 200|Gentian root: 35|Galangal: 15|Ginger: 10|Mace: 5|Alcohol 90°: 1½ L|Water: 800 g','Prepare by digestion.');
replaceRossiStock('r188-stettino','Gentian: 1000|Centaury: 1000|Orange peel: 1000|Zedoary: 500|Alkanet: 165|Alcohol 60°: 20 L','Named Stettino preparation. Alkanet is recorded for historical research only.');
// A stomachic amaro stock and a stomachic elixir stock are distinct headings.
for(let i=componentLinks.length-1;i>=0;i--)if(componentLinks[i].parent==='r561-stomatico'&&['r210-stomatico1','r210-stomatico2'].includes(componentLinks[i].stock))componentLinks.splice(i,1);
for(const p of ['r556-stomatico','r561-elisir'])for(const s of ['rscan-elisir3','rscan-elisir4'])componentLink(p,s,'The finish cites p. 210 without identifying a numbered elixir variant.','Named stock alternative');
for(const [parent,stocks] of [
 ['amburgo',['rscan-amburgo1','rscan-amburgo2']],
 ['carlsbad',['rscan-carlsbad']],['haftmann',['rscan-haftmam']],
 ['inglese',['rscan-inglese1','rscan-inglese2','rscan-inglese3','rscan-inglese4','rscan-inglese5']],
 ['italiano',['rscan-italiano1','rscan-italiano2']],
 ['olandese',['rscan-olandese1','rscan-olandese2']],['polacco',['rscan-polacco']],
 ['reale',['rscan-reale1','rscan-reale2','rscan-reale3']],['rosa',['rscan-rosa']],
 ['spagnuolo',['rscan-spagnolo1','rscan-spagnolo2','rscan-spagnolo3','rscan-spagnolo4','rscan-spagnolo5']],
 ['stomatico',['rscan-stomatico1','rscan-stomatico2','rscan-stomatico3']],
 ['turco',['rscan-turco']],['turingia',['rscan-turingia']],['westfalia',['rscan-westfalia']],
 ['gocce-amburgo',['rscan-gocce-amburgo1','rscan-gocce-amburgo2']],
 ['gocce-danzica',['rscan-gocce-danzica1','rscan-gocce-danzica2','rscan-gocce-danzica3','rscan-gocce-danzica4']]
]){
 const id='r561-'+parent;
 for(const stock of stocks)componentLink(id,stock,'The p. 561 table cites the named preparation. Where several variants share a name, it does not select a numbered version.',stocks.length>1?'Named stock alternative':'Documented component');
 delete pendingComponents[id];
}
for(const stock of ['rscan-breslavia2','rscan-breslavia3'])componentLink('r561-breslavia',stock,'The table cites p. 170, where the Breslavia series begins. This later numbered variant is an alternative, not a confirmed choice.','Named stock alternative');
for(const stock of ['rscan-erbe2','rscan-erbe3','rscan-erbe4','rscan-erbe5','rscan-erbe6'])componentLink('r561-erbe',stock,'The table cites p. 175, where the stomachic herb series begins. Later numbered variants are alternatives.','Named stock alternative');
// Correct broad sensory profiles only where the cited botanical profile is reasonably clear.
updateRecordClassification('r561-carlsbad','Aromatic','Amaro','Finished formula + extract','The referenced stock combines orange, cinnamon, cassia and cloves with bitter herbs. The finish adds syrup.');
updateRecordClassification('r561-rosa','Aromatic','Amaro','Finished formula + extract','The stock combines orange and warm spices with rose essence added after maceration. The finish adds syrup.');
updateRecordClassification('r561-polacco','Aromatic','Amaro','Finished formula + extract','The stock combines cinnamon, cloves, anise, rosemary and mint. The finish adds a small amount of syrup.');
updateRecordClassification('r561-olandese','Undetermined','Amaro','Finished formula + extract','The two cited Dutch stocks differ materially. One emphasizes gentian, aloe and orange; the other uses essences.');
updateRecordClassification('r561-inglese','Undetermined','Amaro','Finished formula + extract','Five different English bitter stocks appear under the same name. The finishing table does not identify a variant.');
const otherRossiStocks=[
 ['colonia','174','Amaro di Colonia','Oranges: 1500|Mint: 1000|Ginger: 500|Gentian: 500|Galangal: 250|Buckbean: 250|Centaury: 250|Zedoary: 250|Wormwood leaves: 250|Valerian: 500|Quassia shavings: 150|Alcohol 70°: 20 L','Named botanical preparation.'],
 ['doctor','174','Amaro Doctor','Sage: 100|Elecampane: 65|Gentian: 65|Rosemary: 65|Angelica: 65|Calamus: 50|Orris: 50|Cinnamon: 15|Cloves: 10|Centaury: 130|Juniper: 225|Alcohol 75°: 8 L','Named botanical preparation.'],
 ['alpine','175','Amaro di erbe alpine','Wormwood: 90|Anise: 80|Calamus: 80|Orange peel: 60|Sage leaves: 60|Peppermint leaves: 50|Juniper berries: 50|Angelica root: 40|Lavender flowers: 40|Cloves: 30|Saffron: 5|Alcohol 90°: 1000|Water: 1000','Macerate in alcohol five days, decant, digest in water eight days, combine and filter.'],
 ['carpazi','172–173','Amaro dei Carpazi','Gentian, calamus, Roman chamomile, wormwood, quassia, nutmeg, mace and lavender flowers: 12 g each|Marjoram: 6 g|White cinnamon, orange flowers, cardamom, angelica root, galangal and ginger: 25 g each|Cloves: 50 g|Immature oranges: 75 g|Cinnamon flowers: 75 g|Lemon peel: 100 g|Bitter orange peel: 300 g|Alcohol 90°: 4 L|Water: 2 L','Digest for eight to fifteen days.'],
 ['iva','183','Amaro Iva','Iva (printed Achillea nioschata): 150 g|Artemisia vulgaris: 50|Lemon balm: 25|Angelica root: 25|Peppermint: 10|Gentian root: 10|Melilot: 5|Alcohol 90°: 1600|Water: 800','Macerate fifteen days. Historical botanical names require identification.'],
 ['malakoff','183–184','Amaro Malakoff','Agaric: 12 g|Hops: 8|Small cardamom: 12|Rhubarb: 12|Buckbean: 30|Ginger: 40|Florentine orris: 50|Cloves: 40|Zedoary: 25|Galangal: 70|Gentian: 70|Cinnamon: 70|Bitter orange peel: 120|Orange peel: 120|Alcohol 90°: 2 L|Water: 1 L','Digest for ten days.'],
 ['fino1','178','Amaro fino I','Gentian: 50|Quassia wood: 75|Cinnamon: 50|Blessed thistle: 200|Buckbean: 400|Alcohol 90°: 4 L|Water: 2 L','Named first variant.'],
 ['fino2','178','Amaro fino II','Blessed thistle: 750|Calamus: 125|Angelica: 400|Cloves: 65|Allspice: 65|Orange peel: 1000|Lemon peel: 1000|Alcohol 70°: 20 L','Named second variant.'],
 ['fino3','179','Amaro fino III','Mampe extract: 10 L|Fine bitter essence: 65 g|Alcohol 95°: 1 L','Blend the named extract with essence and alcohol.'],
 ['eibenstocker','177–178','Amaro Eibenstocker','Sandalwood: 250|Sassafras wood: 40|Orange peel: 165|Lemon peel: 165|Gentian: 250|Ginger: 165|Zedoary: 330|Sage: 330|Nutmeg: 750|Cloves: 330|Ceylon cinnamon: 330|Cardamom: 330|Cubeb: 40|Galangal: 85|Cascarilla: 40|Cinnamon flowers: 330|Alcohol 60°: 24 L','Historical formula containing sassafras. Do not reproduce directly.'],
 ['frisia','179','Amaro della Frisia','Bitter orange peel: 2000|Wormwood: 1250|Galangal: 1250|Gentian: 1250|Alcohol 75°: 15 L|Spanish bitter essence: 10 g per kg of extract','Add the dissolved essence to the extract.'],
 ['assenzio1','195','Assenzio Svizzero I','Star anise: 1000|Green anise: 1000|Fennel: 1000|Wormwood: 500|Hyssop: 200|Calamus: 500|Lemon balm: 400|Alcohol 85°: 20 L','The source specifies green coloring with indigo tincture and sugar color.'],
 ['assenzio2','195–196','Assenzio Svizzero II','Fennel: 1250|Green anise: 1250|Elecampane: 325|Calamus: 325|Wormwood: 325|Hyssop: 25|Spearmint: 25|Alcohol 85°: 15 L','Eight days. Coloring as in the previous recipe.'],
 ['assenzio3','196','Assenzio Svizzero III','Wormwood: 600|Calamus: 600|Angelica: 600|Green anise: 600|Star anise: 300|Cumin: 300|Fennel: 300|Coriander: 300|Alcohol 85°: 20 L','Coloring as in the previous recipe.'],
 ['assenzio4','196','Assenzio Svizzero IV','Wormwood essence: 12|Star anise essence: 6|Fennel essence: 6|Russian anise essence: 30|Absolute alcohol: 1000|Rum extract: 100 g','Add rum extract after dissolving the essences. Historical coloring is specified.']
];
for(const row of otherRossiStocks)scanStock(...row);
for(const s of ['rscan-assenzio1','rscan-assenzio2','rscan-assenzio3','rscan-assenzio4'])componentLink('r561-assenzio',s,'The finishing table cites p. 195, where the Swiss absinthe series begins. No variant is selected.','Named stock alternative');
// The quick preparation describes a packet, not an individual measured batch.
researchedFormulas['r620-quick-method'].method='Rossi describes a prepared botanical packet digested for two to three hours in 1 L alcohol and ½ L water. Filter and press, then add a warm solution of 1 kg sugar in ½ L water. The packet weight is unspecified. This is a historical method and not a home procedure.';
scanStock('china3','173–174','Amaro di China III','Cinchona: 200|Orange peel: 100|Cardamom: 30|Cinnamon: 20|Alcohol 90°: 1½ L|Water: 800 g','Named third preparation.');
for(const stock of ['r173-china2','rscan-china3'])componentLink('r556-china1',stock,'The finished elixir cites p. 173 without selecting a numbered China preparation.','Named stock alternative');
delete pendingComponents['r561-assenzio'];
researchedFormulas['r557-fernet'].ingredients=[
 'Licorice root: 100','Licorice juice: 50','Rhubarb: 20','White agaric: 10','Galangal: 20','Aloe: 10','Cloves: 10','Saffron: 5',
 'Alcohol 90°: 0.8 L','Water: 0.4 L','Finishing alcohol 90°: 4.2 L','Malaga wine: 1 L','Finishing water: 3.5 L',
 'Essences in finishing alcohol, drops: angelica 20, anise 20, lemon 15, bitter almond 10, coriander 12, wormwood 12, peppermint unspecified, marjoram 5'
];
researchedFormulas['r557-fernet'].method='Macerate and filter, then add the aromatic finishing alcohol, Malaga wine and water. Printed yield 10 L at 46%. Historical reference only. Bitter almond and other essences require safety review.';
for(const r of historicalCatalog.filter(x=>x.id.startsWith('rscan-'))){
 const m=researchedFormulas[r.id].method;
 if(/^(Blend|Dissolve the .* blend)|^Essence-based/.test(m))r.method='Blending';
}
for(const [key] of rossiFinishRows)classificationAudit['r561-'+key].kind='Finished formula + extract';
