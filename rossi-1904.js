// Antonio Rossi, Manuale del liquorista, second edition revised by Arturo Castoldi (1904).
// Partial review of original Parma page images. Printed page + 17 = viewer page.
const rossiBase='https://flippingbooks.comune.parma.it/Libri/ROSSI-Manuale%20del%20liquorista/';
const rossiURL=p=>rossiBase+(Number(String(p).split('–')[0])+17)+'/';
function rossiRecord(id,page,title,english,category,style,kind,ingredients,method,basis,abv){
 const url=rossiURL(page);
 const methodLabel=/distillation/i.test(method)?'Distillation':/maceration|macerated/i.test(method)?'Maceration':/blend/i.test(method)?'Blending':kind==='Supporting preparation'?'Botanical preparation':'Historical method';
 appendAuditRecord({id,book:'Rossi',year:'1904',page:String(page),title,english,category,method:methodLabel,status:'Reference only',url},
 {ingredients,method:method+' Historical reference only; no practical safety assessment or home adaptation. Unlabeled botanical quantities retain the printed figures.',url,verification:'Visually checked against the original printed pages in the Parma digital edition (1904). Rossi review remains partial.'},
 {style,kind,category,basis});
 if(abv)historicalABV[id]=abv+' (printed finished strength)';
}
// Named finished formulas: printed pages 555–560 and 561–564.
const rossiStandalone=[
 ['r555-kujawier1','555','Elisir stomatico Kujawier I','Kujawier stomachic elixir I','Elixir','Aromatic elixir',['Orange peel: 30','Oranges: 30','Tonka bean: 25','Galangal: 25','Gentian: 25','Cloves: 20','Ginger: 20','Star anise: 12','Cinnamon: 12','Juniper berries: 12','Nutmeg: 5','90° alcohol: 1.7 L','Water: 0.8 L','Syrup: 1.25 L','Finishing water: 2.5 L','Finishing 90° alcohol: 3.75 L','Ginger, cinnamon, coriander, lemon balm, angelica and orange-flower essences (printed drop quantities)'],'Maceration and finishing blend; printed yield 10 L.','Citrus and warm spices with bitter gentian. Tonka-containing formula is archival, not a home recipe.','48%'],
 ['r556-kujawier2','556','Elisir stomatico Kujawier II','Kujawier stomachic elixir II','Elixir','Aromatic elixir',['Immature oranges: 100','Orange peel: 35','Gentian: 25','Zedoary: 25','Cinnamon: 25','Cloves: 20','Lemon balm: 10','Centaury: 5','Cardamom: 5','Star anise: 10','Fennel: 5','90° alcohol: 2500','Water: 750','Syrup: 1000'],'Eight-day maceration, filtration and syrup finish.','Named variant with citrus, roots and warm spices.'],
 ['r556-stomatico','556','Elisir stomatico','Stomachic elixir','Elixir','Herbal elixir',['Special extract (printed p. 210): 1.2 L','90° alcohol: 4.5 L','Syrup: 1.5 L','Water: 2.8 L'],'Finishing blend of a named stock; printed yield 10 L.','Named stomachic elixir; stock page still requires verification.','40%'],
 ['r556-china1','556–557','Elisir di China I','Cinchona elixir I','Elixir','China elixir',['Special extract (printed p. 173): 2.8 L','90° alcohol: 8.8 L','Malaga wine: 1 L','Syrup: 1.5 L','Glycerin: 0.5 L','Water: 5.7 L','Bitter-almond essence and neroli essence'],'Finishing blend; printed yield 20 L.','Named China elixir; the exact source-stock composition is pending. Bitter-almond essence is archival only.','46%'],
 ['r557-china2','557','Elisir di China II','Cinchona elixir II','Elixir','China elixir',['Bitter orange peel: 120','Sweet orange peel: 200','Cinchona bark: 600','Gentian: 100','Cinnamon: 50','Cardamom: 2','Cloves: 2','90° alcohol: 4 kg (as printed)','White wine: 2½ kg (ditto mark as printed)','Sugar: 3 kg','Water: 3½ L'],'Eight-day maceration and syrup finish.','Cinchona-dominant botanical formula, with wine and spirit.'],
 ['r557-fernet','557–558','Elisir Fernet','Fernet elixir','Elixir','Fernet elixir',['Licorice root: 100','Licorice juice: 50','Rhubarb: 20','White agaric: 10','Galangal: 20','Aloe: 10','Cloves: 10','Saffron: 5','90° alcohol and water','Angelica, anise, lemon, bitter almond, coriander, wormwood, peppermint and marjoram essences','Malaga wine'],'Macerated tincture combined with aromatic spirit, wine and water; printed yield 10 L. Hazardous historical materials and concentrated essences are not suitable for direct home adaptation.','Explicitly named Fernet; roots, bitter agents, peppermint and spice. Not evidence of a proprietary Fernet-Branca recipe.','46%'],
 ['r558-milano','558','Gocce di Milano','Milan drops','Bitters','Herbal bitters',['Orange peel: 50','Lemon peel: 25','Wormwood: 20','Angelica root: 20','Bogbean: 20','Calamus: 15','Orris: 15','Fennel: 15','Anise: 15','Cinnamon: 8','Cloves: 8','Marjoram: 8','Sage: 8','Rosemary: 8','Thyme: 8','90° alcohol: 1.6 L','Water: 0.9 L','Finishing alcohol: 3.25 L at 90°','Finishing water: 2.5 L','Red wine: 0.5 L','Syrup: 1.25 L'],'Maceration and finishing blend; printed yield 10 L.','Mixed bitter herbs, citrus and anise; named drops, not a stock.','45%'],
 ['r559-gottardo','559','Gocce del S. Gottardo','Saint Gotthard drops','Bitters','Herbal bitters',['Orange peel: 60','Juniper berries: 30','Calamus: 30','Oranges: 30','Gentian: 30','Lavender flowers: 25','Roman chamomile: 20','Cinnamon: 20','Spearmint: 15','Zedoary: 15','Coriander: 15','Bogbean: 10','Cardamom: 5','Cloves: 7','90° alcohol: 1.7 L','Water: 0.8 L','Syrup: 0.8 L','Finishing water: 3.5 L','Finishing 90° alcohol: 3.3 L','Wormwood, bitter orange, peppermint, anise, cinnamon, clove, thyme, galangal, angelica, coriander and oregano essences/extracts'],'Maceration, pressing and finishing blend. Concentrated oil doses not reproduced.','Named drops; complex herb and citrus formula.'],
 ['r560-melange','560','Melange','Mixed bitter','Bitters','Herbal bitters',['Cinchona: 25','Gentian: 20','Quassia: 20','Rue: 10','Calamus: 5','Zedoary: 5','Aloe: 2','Alcohol: 1.5 L','Water: 3.2 L','Sugar: 3 kg'],'Printed blend; no individual procedure on this page. Rue and aloe make this archival only.','Bitter-root blend with substantial sweetening.'],
 ['r560-scottum','560','Scottum','Scottum bitter','Bitters','Herbal bitters',['Aloe: 40','Rhubarb: 20','Calumba root: 20','Quassia: 10','Red wine: 6 L','Burnt sugar: 500 g','90° alcohol: 4 L'],'Printed blend; no individual procedure on this page. Historical reference only.','Aloe is more prominent than rhubarb, so not a primary Rabarbaro style.'],
 ['r560-vokta','560','Vokta','Vokta bitter','Amaro','Kräuterlikör',['Blessed thistle: 25','Centaury: 25','Cinnamon: 20','Anise: 20','Thin orange peels: 10','Alcohol: 7 L','Water: 4 L','Sugar: 3 kg'],'Printed blend; no individual procedure on this page.','Named bitter with herbal backbone; comparable family to later Castoldi Worta, not a proven identical formula.'],
 ['r561-alba','561–562','Amaro d’Alba','Alba bitter','Amaro','Kräuterlikör',['Wormwood tops: 50','Cloves: 25','Cinnamon: 25','Green anise: 25','Cubeb: 25','Coriander: 25','Chamomile: 40','Rosemary: 40','Lavender: 40','Peppermint: 40','Marjoram: 40','Cumin: 40','Centaury: 80','Blessed thistle: 80','Ginger: 80','Orange peel: 80','Lemon peel: 80','60° alcohol: 22 L','Finishing water: 7.5 L','Finishing 90° alcohol: 1 L','Syrup: 8.5 L'],'Historical distillation and finishing blend; dark brown result.','Mixed bitter herbs and spices; earlier named counterpart to Castoldi Alba.'],
 ['r562-brescia','562–563','Amaro di Brescia','Brescia bitter','Amaro','Kräuterlikör',['Juniper: 40','Green anise: 40','Sage: 40','Bitter orange peel: 40','Wormwood: 40','Calamus: 40','Peppermint: 20','Lavender: 20','Angelica: 20','Cloves: 20','80° alcohol: 5.5 L','Water: 3 L for historical distillation','Sugar: 1.75 kg','Syrup water: 4 L'],'Historical distillation and syrup finish; volume brought to 10 L and colored with caramel.','Mixed herbal and citrus profile.'],
 ['r563-breslavia','563–564','Amaro di Breslavia','Breslau bitter','Amaro','Kräuterlikör',['Thyme, marjoram, angelica, cardamom, cloves, rosemary and orris: 15 each','Lungwort, bay berries, cumin and elder: 35 each','Orange peel, lemon peel, oranges, calamus, centaury, cinnamon, ginger and juniper: 65 each','Galangal and green anise: 125 each','60° alcohol: 22 L','Finishing water: 7.5 L','Additional alcohol: 1 L (strength not printed)','Syrup: 8.5 L'],'Historical distillation and finishing blend; dark brown.','Complex herbal and aromatic profile.'],
 ['r564-danzica','564','Amaro di Danzica','Danzig bitter','Amaro','Kräuterlikör',['Zedoary: 15','Cloves: 20','Star anise: 20','Cinnamon: 30','Sage: 40','Bogbean: 60','Spearmint: 60','Angelica: 60','Green anise: 100','Juniper: 125','Calamus: 125','Bitter oranges: 190','60° alcohol: 22 L','Finishing water: 7.5 L','70° finishing alcohol: 1.5 L','Syrup: 8.5 L'],'Historical distillation and finishing blend; dark brown.','Herbal and citrus with anise.']
];
for(const [id,page,title,en,category,style,ingredients,method,basis,abv] of rossiStandalone)rossiRecord(id,page,title,en,category,style,'Historical formula',ingredients,method,basis,abv);
classificationAudit['r557-fernet'].related=[{style:'Fernet',kind:'Named historical relation',reason:'The printed title explicitly identifies Fernet; the source calls it an elixir, but it is a finished beverage relevant to the amaro style.'}];
classificationAudit['r557-china2'].related=[{style:'China',kind:'Botanical relation',reason:'Cinchona dominates the formula, although Rossi calls it an elixir.'}];
classificationAudit['r556-china1'].related=[{style:'China',kind:'Named historical relation',reason:'Explicit China name; exact stock verification pending.'}];
pendingComponents['r556-stomatico']='Rossi explicitly points to printed p. 210. The stock has not yet been transcribed.';
pendingComponents['r556-china1']='Rossi explicitly points to printed p. 173. The stock has not yet been transcribed.';
// Printed p. 561 finishing table. Rossi's rows are distinct source occurrences, not assumed identical to Castoldi 1921.
const rossiFinishRows=[
 ['aromatico','Amaro aromatico','Aromatic bitter','Amaro','Aromatic','169',500,14.25,5.75,14],
 ['amburgo','Amaro di Amburgo','Hamburg bitter','Amaro','Undetermined','166',1000,14,10,10],
 ['carlsbad','Amaro di Carlsbad','Carlsbad bitter','Amaro','Undetermined','171',1000,13.25,8,11.75],
 ['erbe','Amaro di erbe stomatiche','Stomachic herbal bitter','Amaro','Kräuterlikör','175',1000,13.25,12,7.75],
 ['haftmann','Amaro di Haftmann','Haftmann bitter','Amaro','Undetermined','179',600,14.25,4,15.75],
 ['stettino','Amaro di Stettino','Stettin bitter','Amaro','Undetermined','188',400,12.75,8,13.25],
 ['turingia','Amaro di Turingia','Thuringian bitter','Amaro','Undetermined','190',500,12.75,14,7.25],
 ['westfalia','Amaro di Westfalia','Westphalian bitter','Amaro','Undetermined','190',400,14.25,5,14.75],
 ['inglese','Amaro inglese','English bitter','Amaro','Undetermined','180',1000,13,null,20],
 ['italiano','Amaro italiano','Italian bitter','Amaro','Undetermined','182',500,12.5,9.5,12],
 ['olandese','Amaro olandese','Dutch bitter','Amaro','Undetermined','184',500,14.25,3,16.25],
 ['polacco','Amaro polacco','Polish bitter','Amaro','Undetermined','184',500,14.25,2,17.75],
 ['reale','Amaro reale','Royal bitter','Amaro','Undetermined','185',350,12.75,12,9.25],
 ['rosa','Amaro rosa','Rose bitter','Amaro','Undetermined','185',500,12.75,14,7.25],
 ['spagnuolo','Amaro spagnuolo','Spanish bitter','Amaro','Undetermined','186',500,12.75,12,9.25],
 ['stomatico','Amaro stomatico','Stomachic bitter','Amaro','Undetermined','188–205',1200,13.25,null,19.75],
 ['breslavia','Amaro stomatico di Breslavia','Breslau stomachic bitter','Amaro','Undetermined','170',1000,13,null,20],
 ['turco','Amaro turco','Turkish bitter','Amaro','Undetermined','190',500,14.25,8,11.75],
 ['boonekamp','Boonekamp','Boonekamp bitter','Amaro','Undetermined','169–170',200,15,0.5,18],
 ['elisir','Elisir stomatico','Stomachic elixir','Elixir','Herbal elixir','210',1000,13,null,20],
 ['gocce-amburgo','Gocce di Amburgo','Hamburg drops','Bitters','Bitters','215',1200,15,8,10],
 ['gocce-danzica','Gocce di Danzica','Danzig drops','Bitters','Bitters','216',1200,15,8,10],
 ['assenzio','Assenzio Svizzero','Swiss absinthe','Other liqueur','Absinthe','195',300,21.5,0.5,12]
];
for(const [key,title,en,category,style,stockPage,extract,spirit,syrup,water] of rossiFinishRows){
 const id='r561-'+key;
 rossiRecord(id,'561',title+' · finishing table',en,category,style,'Historical formula',['Special extract: '+extract+' (printed quantity; stock p. '+stockPage+')','85° alcohol: '+spirit+' L','Syrup: '+(syrup===null?'none (printed dash)':syrup+' L'),'Water: '+water+' L'],'Finishing blend of source extract, alcohol, syrup and water.','Printed finished blend; '+(style==='Undetermined'?'sensory style intentionally unassigned until the exact stock botanicals are reviewed.':'broad classification based on explicit title; stock composition still pending.'));
 pendingComponents[id]='Original Rossi stock referenced at printed p. '+stockPage+'; it has not yet been transcribed. No later Castoldi stock is presumed equivalent.';
}
// Turin stocks and dry mixture recipes remain supporting materials, not drinking-strength vermouth.
const rossiStocks=[
 ['r237-torino1','237','Wermouth di Torino I','Turin vermouth extract I',['Blessed thistle: 200','Cinchona: 125','Centaury: 100','Wormwood: 100','Peppermint, orange peel, agaric, calamus and gentian: 50 each','Angelica root, cardamom, coriander and guaiac wood: 25 each','60° alcohol: 5 L']],
 ['r238-torino2','238','Wermouth di Torino II','Turin vermouth extract II',['Cinchona: 500','Coriander: 400','Gentian: 300','Wormwood: 200','Orange peel, calamus, elecampane and angelica root: 100 each','Zedoary and orris: 50 each','Cinnamon: 25','Mace and cloves: 20 each','60° alcohol: 10 L']],
 ['r238-torino3','238','Wermouth di Torino III','Turin vermouth extract III',['Hyssop: 200','Angelica seed: 150','Coriander: 200','Wormwood: 300','Calamus, cinchona and blessed thistle: 200 each','Dittany and elecampane: 50 each','Yarrow: 100','Cinnamon and mace: 25 each','Agaric and quassia: 20 each','60° alcohol: 10 L']]
];
for(const [id,page,title,en,ingredients] of rossiStocks)rossiRecord(id,page,title,en,'Preparation','Botanical extract','Supporting preparation',ingredients,'Alcoholic extract listed in the preparations chapter; no finished wine dose printed.','Explicit Turin vermouth stock. No finished wine blend or stock dosage verified.');
rossiRecord('r620-quick-method','620–621','Preparazione estemporanea di liquori','Rapid liqueur preparation method','Preparation','Blending or extraction method','Supporting method',[],'Rossi describes ready-made dry botanical packets extracted in diluted alcohol and followed by a sugar solution. Packet weight per batch is not established.','General process for the following dry mixtures; not a standalone finished beverage.');
const rossiDry=[
 ['r621-gocce','621','Gocce amare','Bitter drops dry mix',['Ginger root: 3','Angostura bark: 15','Cinchona bark: 15','Calamus: 30','Rhubarb: 40','Orange peel: 100']],
 ['r621-boonekamp','621','Amaro Boonekamp','Boonekamp dry mix',['Rhubarb: 8','Anise: 10','Cloves: 15','Turmeric root: 15','Cinnamon: 22','Orange peel: 30','Immature oranges: 90','Gentian root: 60']],
 ['r622-stomatico','622','Amaro stomatico','Stomachic bitter dry mix',['Saffron: 3','Peppermint: 100','Calamus, gentian, galangal and licorice root: 120 each','Centaury: 25','Pimpinella: 100','Elderflower: 150']],
 ['r622-svedese','622','Elixir svedese','Swedish elixir dry mix',['Aloe: 50','Gentian, zedoary, agaric, myrrh and theriac: 10 each','Rhubarb: 15','Licorice and centaury: 20 each','Saffron: 4']],
 ['r623-wermouth','623','Wermouth','Vermouth dry botanical mix',['Wormwood: 100','Iva: 50','Licorice: 20','Ginger: 10','Cinnamon: 7','Lupulin: 3','Mace: 1','Angelica root, anise and calamus: 2 each','Cinchona: 20']]
];
for(const [id,page,title,en,ingredients] of rossiDry){
 rossiRecord(id,page,title,en,'Preparation','Botanical extract','Supporting preparation',ingredients,'Dry botanical mixture in the rapid preparation section; no individually quantified finished drink.','Source component, not a separate finished amaro or vermouth recipe.');
 componentLink(id,'r620-quick-method','The printed dry mixtures follow this generic preparation method.','Documented method');
}
