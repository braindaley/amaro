// The nine exploration styles agreed for vermouth. Historical names remain on records.
const vermouthDisplayLabels={
 'Sweet red':'Rosso','Cacao and spice':'Cacao and spice','Vanilla':'Vanigliato',
 'Bitter / Americano':'Bitter / Amaro (Punt e Mes)','Sweet white':'Bianco',
 'Dry':'Dry','Extra dry':'Extra dry','Rosé':'Rosé','Specialty wine':'Specialty wine'
};
const vermouthAssignments={
 "c655-208": "Sweet white",
 "c656-209": "Sweet white",
 "c657-211": "Sweet white",
 "c657-212": "Sweet white",
 "c658-213": "Sweet white",
 "c658-214": "Sweet white",
 "c658-215": "Sweet white",
 "c658-216": "Sweet white",
 "c658-218": "Sweet white",
 "c658-219": "Sweet white",
 "c658-220": "Sweet white",
 "c658-221": "Sweet white",
 "c658-222": "Sweet white",
 "c658-223": "Sweet white",
 "c658-224": "Sweet white",
 "c658-225": "Sweet white",
 "c658-226": "Sweet white",
 "c658-227": "Sweet white",
 "c658-228": "Sweet white",
 "c660-229": "Sweet white",
 "c662-232": "Sweet white",
 "s1": "Sweet white",
 "sala-207-45": "Sweet white",
 "sala-209-46": "Sweet white",
 "sala-212-48": "Sweet white",
 "sala-213-49": "Sweet white",
 "sala-214-50": "Sweet white",
 "sala-217-53": "Sweet white",
 "sala-219-56": "Sweet white",
 "g138-vermouth": "Sweet white",
 "g139-vermouth": "Sweet white",
 "g140-torino": "Sweet white",
 "g320-toscano": "Sweet white",
 "g321-torino": "Sweet white",
 "v577-vermouth": "Sweet white",
 "caracciolo-vermouth": "Sweet white",
 "c656-210": "Bitter / Americano",
 "c658-217": "Bitter / Americano",
 "c665-240": "Bitter / Americano",
 "c665-241": "Bitter / Americano",
 "c666-244": "Bitter / Americano",
 "c666-246": "Bitter / Americano",
 "s3": "Bitter / Americano",
 "s5": "Bitter / Americano",
 "s7": "Bitter / Americano",
 "additional-14": "Bitter / Americano",
 "sala-219-55": "Bitter / Americano",
 "g141-china": "Bitter / Americano",
 "c665-242": "Specialty wine",
 "c665-243": "Specialty wine",
 "c667-247": "Specialty wine",
 "c667-248": "Specialty wine",
 "c667-249": "Specialty wine",
 "s4": "Specialty wine",
 "s8": "Specialty wine",
 "additional-15": "Specialty wine",
 "sala-218-54": "Specialty wine",
 "c668-250": "Vanilla",
 "c668-251": "Vanilla",
 "s9": "Vanilla",
 "sala-211-47": "Vanilla",
 "c666-245": "Cacao and spice",
 "s6": "Cacao and spice",
 "sala-216-52": "Dry"
};
const removedVermouthStyles=new Set(['Chinato vermouth','Herbal vermouth','Aromatic vermouth','Citrus vermouth','Sparkling vermouth','Vermouth (unspecified)']);
for(const [id,style] of Object.entries(vermouthAssignments)){
 const rec=historicalCatalog.find(x=>x.id===id);
 if(!rec)throw Error('Missing vermouth record '+id);
 const audit=classificationAudit[id]??={};
 const previous=audit.style||catalogStyleAssignments[id]||'';
 audit.style=style;
 audit.basis=({
  'Sweet white':'Closest agreed style based on the white wine or white grape must. Where sweetness or finished color is not stated, Bianco is a provisional placement.',
  'Bitter / Americano':'Closest agreed style based on named bitter, cinchona or bitter herbal addition. The historical formula is not a reproduction of Punt e Mes.',
  'Specialty wine':'Closest agreed style based on the named wine, such as Barolo, Marsala or Madeira. Check the source for the proportion of the named wine.',
  'Vanilla':'Vanilla is a documented accent in this formula.',
  'Cacao and spice':'Provisional comparison based on the spice liqueur addition. The historical formula does not document cacao.',
  'Dry':'The source specifies dry white wine and leaves added sugar to taste. Finished sweetness is not established.'
 })[style];
 if(id==='c667-247')audit.basis='Provisional specialty wine placement because Marsala is listed. This historical medicinal formula contains poisonous nux vomica and is unsuitable for consumption.';
 if(id==='c656-210')audit.basis='Provisional bitter vermouth comparison based on prominent cinchona and other bitter botanicals. Asti wine is also specified.';
 if(id==='c658-217')audit.basis='Provisional bitter vermouth comparison based on the prominent cinchona and other bitter roots.';
 if(id==='c666-245'||id==='s6')audit.basis='Provisional spice comparison from the Garus addition, which lists cinnamon, mace and saffron. Cacao is not documented.';
 if(style==='Sweet white'&&['c655-208','c658-213','c658-214','c658-215','c658-216','c658-218','c658-219','c658-220','c658-221','c658-222','c658-223','c658-224','c658-225','c658-226','c658-227','c658-228','c660-229','c662-232','g138-vermouth','g139-vermouth','g140-torino','g321-torino','v577-vermouth'].includes(id))
  audit.basis='Provisional Bianco placement based on the white wine or white grape base. Finished sweetness and color are not established by the base alone.';
 if(previous&&previous!==style)audit.previousVermouthStyle=previous;
 // Keep one primary exploration style per vermouth record.
 audit.related=[];
}
const carbonation=historicalCatalog.find(x=>x.id==='c668-252');
carbonation.sourceCategory??=carbonation.category;carbonation.category='Preparation';
Object.assign(classificationAudit['c668-252']??={},{
 style:'Blending or extraction method',category:'Preparation',kind:'Supporting method',
 basis:'The source carbonates an already prepared vermouth without specifying its base style. Carbonation is a method shared by the agreed styles.'
});
for(const rec of historicalCatalog){
 const audit=classificationAudit[rec.id];
 if(audit?.related)audit.related=audit.related.filter(x=>!removedVermouthStyles.has(x.style));
}
for(let i=guide.length-1;i>=0;i--)if(removedVermouthStyles.has(guide[i][0]))guide.splice(i,1);
const ordinaryDiscovery=discoveries.find(x=>x.anchor==='ordinary-vermouth');
if(ordinaryDiscovery)ordinaryDiscovery.style='Sweet white';
