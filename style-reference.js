// Reference chart supplied for this notebook. Alcohol values are approximate
// style comparisons, not measured strengths of individual historical recipes.
const styleReference = {
 'Aperitivo':['Light and citrus-based','Campari, Aperol, Bruto Americano','Transparent red, orange or yellow','~25%'],
 'Citrus':['Light and citrus-based','Amaro Nonino, Bittermens Citron Sauvage, Southern Amaro','Amber or copper','~27%'],
 'Génépy':['Light and citrus-based','Dolin Génépy Le Chamois, Quaglia Génépy, Génépi des Pères Chartreux','Transparent straw or amber','~40%'],
 'Alpine':['Minty herbal','Braulio, Amaro d’Erbe Nina, Amaro Lazzaroni','Dark brown, green or caramel','~26%'],
 'Fernet':['Minty herbal','Fernet-Branca, Branca Menta, Fernet Leopold','Very dark, nearly opaque','~39%'],
 'Kräuterlikör':['Minty herbal','Jägermeister, Becherovka, Gammel Dansk','Light to dark gold or brown','~39%'],
 'Sweet':['Medium / cola','Meletti Amaro, Never Bitter Amaro, Lucano Anniversario Amaro','Dark yellow or brown to light orange','~31%'],
 'Aromatic':['Medium / cola','Amaro Lucano, Luxardo Amaro Abano, Santa Maria al Monte','Light amber to dark brown','~31%'],
 'Cola':['Medium / cola','Averna, Amaro Ciociaro, Art in the Age Root Liqueur','Dark rusty cola brown','~29%'],
 'Felsina':['Medium / cola','Amaro Nardini, Ramazzotti, Schiavo Amaro Felsina, St. Agrestis Amaro, Montenegro','Dark cola brown','~29%'],
 'Carciofo':['Dark intense','Cynar, Cynar 70, C3 Carciofo','Dark brown, almost opaque','~26%'],
 'China':['Dark intense','Elixir China Gambacciana, Amaro Nardini','Dark red to brown','~26%'],
 'Chinato':['Dark intense','Barolo Chinato','Dark, deep red','~26%'],
 'Rabarbaro':['Dark intense','Amaro Sfumato Rabarbaro, Zucca Rabarbaro Amaro, Amaro dell’Etna','Dark reddish brown, almost opaque','~30%'],
 'Tartufo':['Dark intense','Amaro al Tartufo, Nero di Norcia','Black','~32%']
};
// The chart lists vermouth as a family without a single alcohol estimate.
const vermouthReference = ['Light and citrus-based','Dolin Dry, Carpano Antica Formula, Carpano Punt e Mes, Cocchi Americano, Martini & Rossi','White: transparent straw. Red: opaque ruby red.','Varies by style and formula'];
function referenceForStyle(style){
 if(styleReference[style])return styleReference[style];
 if(guideFamily(style)==='Vermouth')return vermouthReference;
 return null;
}
function referenceFieldsHTML(style){
 const ref=referenceForStyle(style);if(!ref)return '';
 const h=safeHTML;
 return '<dl class="style-card-profile reference-fields">'+['Bittered liqueur type','Examples in reference','Color','Typical alcohol'].map((label,i)=>'<div><dt>'+h(label)+'</dt><dd>'+h(ref[i])+'</dd></div>').join('')+'</dl>';
}
