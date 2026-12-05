const fs=require('fs');
const html=fs.readFileSync('dist/index.html','utf8');
const Q=Function('return '+html.slice(html.indexOf('const Q=')+8,html.indexOf('];\nQ.forEach')+1))();
const evidence={
 'ia-legacy-15':['https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392','#a20'],
 'ia-legacy-17':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a43'],
 'ia-legacy-18':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a30'],
 'ia-legacy-19':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a70'],
 'ia-legacy-20':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a35'],
 'inap-advo-pi-2025-q25':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a54'],
 'inap-advo-l-2025-extra-q31':['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a54']
};
const lbrl='https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392';
const ce='https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229';
const rof='https://www.boe.es/buscar/act.php?id=BOE-A-1986-33252';
for(const [id,article] of Object.entries({
 'official-legacy-91':'a21','inap-advo-l-2024-a-q12':'a20','inap-advo-l-2018-a-q4':'a20',
 'inap-advo-l-2023-extra-q39':'a19','alcala-real-c1-2025-q3':'a11',
 'alcala-real-c1-2025-q5':'a21','alcala-real-c1-2025-q7':'a23',
 'malaga-c1-2021-q46':'a22','malaga-c1-2021-q66':'a127',
 'malaga-aux-2021-q11':'a127','granada-c1-2025-q86':'a26',
 'sevilla-ayto-c1-2026-m1-q79':'a29',
 'granada-c1-2025-q27':'a27','las-gabias-c1-2024-q29':'a27',
 'inap-advo-l-2025-q10':'a121','granada-c1-2024-q40':'a121',
 'granada-c1-2024-q10':'a127','malaga-c1-2021-q48':'a128',
 'cadiz-dip-c1-2026-a-q21':'a78','teruel-c1-2024-q13':'a13',
 'sevilla-ayto-c1-2026-m1-q71':'a25','malaga-aux-2021-q33':'a123'
}))evidence[id]=[lbrl,'#'+article];
for(const id of ['ia-legacy-60','jaen-c1-2025-theory-q14','junta-c1-2022-q11'])evidence[id]=[ce,'#a140'];
for(const [id,article] of Object.entries({
 'inap-advo-l-2023-extra-q13':'a65','inap-advo-l-2024-a-q3':'a63',
 'inap-advo-l-2018-a-q10':'a63','malaga-c1-2025-q2':'a62',
 'ss-c1-l-2025-a-q5':'a68','teruel-c1-2024-q2':'a68',
 'teruel-c1-2024-q4':'a71','teruel-c1-2024-q7':'a69',
 'malaga-c1-2021-q7':'a68','inap-advo-l-2024-a-q4':'a71'
}))evidence[id]=[ce,'#'+article];
evidence['inap-advo-l-2025-extra-q9']=[ce,'#a138'];
for(const [id,article] of Object.entries({'official-legacy-95':'art78','malaga-c1-2025-s2-q28':'art102','granada-c1-2025-q56':'art82'}))evidence[id]=[rof,'#'+article];
function csv(x){return '"'+String(x??'').replaceAll('"','""')+'"'}
const ids=new Set(Q.map(q=>q[8]));
for(const id of Object.keys(evidence))if(!ids.has(id))throw Error('Evidencia sin pregunta activa: '+id);
const rows=[['id','tema','procedencia','referencia','respuesta_marcada','estado_contraste_normativo','fuente_contrastada']];
for(const q of Q)rows.push([q[8],q[0],q[7],q[6],q[3][q[4]],evidence[q[8]]?'contrastada':'pendiente',evidence[q[8]]?.join('')||'']);
fs.writeFileSync('LEGAL_AUDIT.csv','\ufeff'+rows.map(row=>row.map(csv).join(',')).join('\n')+'\n');
console.log(`Preguntas: ${Q.length}; contrastadas con norma primaria: ${Object.keys(evidence).length}; pendientes: ${Q.length-Object.keys(evidence).length}`);
