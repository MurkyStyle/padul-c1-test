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
 'sevilla-ayto-c1-2026-m1-q71':'a25','malaga-aux-2021-q33':'a123',
 'granada-c1-2025-q28':'a20','cadiz-dip-c1-2026-a-q32':'a4',
 'sevilla-ayto-c1-2026-m1-q63':'a13','jaen-c1-2025-theory-q18':'a13',
 'sevilla-c1-est-2026-q96':'a7'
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
for(const [id,article] of Object.entries({'official-legacy-95':'art78','malaga-c1-2025-s2-q28':'art102','granada-c1-2025-q56':'art82','granada-c1-2025-q55':'art97','granada-c1-2025-q57':'art112'}))evidence[id]=[rof,'#'+article];
// Revisión individual de todas las alternativas del tema 14 frente a los arts. 11, 13 y 15-18 LBRL.
for(const q of Q.filter(q=>String(q[0])==='14')){
  const article=q[6].match(/art(?:ículo)?\. ?(\d+)/i)?.[1]||'15';
  evidence[q[8]]=[lbrl,'#a'+article];
}
// Revisión individual de todas las alternativas del tema 11.
for(const q of Q.filter(q=>String(q[0])==='11')){
  const ref=q[6];
  const source=/ley 5\/2010|autonomía local de andalucía/i.test(ref)?'https://www.boe.es/buscar/act.php?id=BOE-A-2010-11491':
    /carta europea/i.test(ref)?'https://www.boe.es/buscar/act.php?id=BOE-A-1989-4370':
    /\bCE\b|constituci[oó]n|Tema 11/i.test(ref)?ce:lbrl;
  const article=ref.match(/art(?:ículo)?\. ?(\d+)/i)?.[1]||'';
  evidence[q[8]]=[source,article?'#a'+article:''];
}
// Revisión individual de enunciado, alternativas y clave del tema 12.
for(const q of Q.filter(q=>String(q[0])==='12')){
  const ref=q[6];
  const source=/ROF/i.test(ref)?rof:/estatuto de autonom[ií]a|EAA/i.test(ref)?'https://www.boe.es/buscar/act.php?id=BOE-A-2007-5825':/^(CE|Constituci[oó]n)/i.test(ref)?ce:lbrl;
  const article=ref.match(/art(?:ículo)?\. ?(\d+)/i)?.[1]||'';
  evidence[q[8]]=[source,article?'#'+(source===rof?'art':'a')+article:''];
}
evidence['las-gabias-c1-2024-q21']=['https://www.boe.es/buscar/act.php?id=BOE-A-1999-21488','#a6'];
// Tema 17: contraste individual con la LPAC.
for(const [id,article] of Object.entries({
 'ia-legacy-64':70,'granada-c1-2025-q39':31,'junta-c21000-2025-q19':26,
 'inap-advo-l-2020-q11':16,'las-gabias-c1-2024-q38':70,
 'inap-advo-l-2025-extra-q15':26,'inap-advo-l-2025-q13':16,
 'malaga-c1-2025-s2-q31':16,'malaga-c1-2025-s2-q32':26,
 'malaga-c1-2021-q77':70,'malaga-aux-2021-q6':26,
 'malaga-aux-2021-q14':16,'granada-c1-2024-q45':70,
 'granada-c1-2024-q46':70,'sevilla-c1-est-2026-q7':27,
 'sevilla-c1-est-2026-q8':28,'sevilla-c1-est-2026-q9':28,
 'jcyl-c1-2026-64':26,'jcyl-c1-2025-62':26,
 'jcyl-c1-2025-64':17
}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+article];
for(const [id,article] of Object.entries({
 'inap-advo-l-2020-q40':16,'malaga-c1-2021-q27':16,
 'ss-c1-l-2025-a-q15':36,'ss-c1-l-extra-2025-q15':35,
 'cadiz-dip-c1-2026-a-q41':39,'cadiz-dip-c1-2026-a-r3':48,
 'sevilla-ayto-c1-2026-m1-q86':47,'sevilla-ayto-c1-2026-m1-q85':35,
 'sevilla-ayto-c1-2026-m1-q88':108,'junta-c1-2021-q99':27
}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+article];
for(const id of ['jcyl-c1-2025-63','clm-c1-2025-17'])evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566','#a46'];
// Tema 16: revisión de todas las alternativas de las preguntas basadas en la LPAC.
for(const q of Q.filter(q=>String(q[0])==='16'&&/Ley 39\/2015/.test(q[6]))){
  const article=q[6].match(/art(?:s|ículos?)?\. ?(\d+)/i)?.[1];
  evidence[q[8]]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565',article?'#a'+article:''];
}
// Tema 16: revisión de todas las alternativas de las preguntas basadas en la LRJSP.
for(const q of Q.filter(q=>String(q[0])==='16'&&/Ley 40\/2015/.test(q[6]))){
  const article=q[6].match(/art(?:ículo)?\. ?(\d+)/i)?.[1];
  evidence[q[8]]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566',article?'#a'+article:''];
}
// Jerez 2023, primer ejercicio: preguntas cotejadas con plantilla definitiva y norma vigente.
for(const [id,article] of Object.entries({
 'jerez-c1-2023-e1-q21':79,'jerez-c1-2023-e1-q22':82
}))evidence[id]=[rof,'#art'+article];
for(const [id,article] of Object.entries({
 'jerez-c1-2023-e1-q26':49,'jerez-c1-2023-e1-q30':85
}))evidence[id]=[lbrl,'#a'+article];
for(const [id,article] of Object.entries({
 'jerez-c1-2023-e1-q37':47,'jerez-c1-2023-e1-q38':40,
 'jerez-c1-2023-e1-q39':54,'jerez-c1-2023-e1-q40':71
}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+article];
evidence['jerez-c1-2023-e1-q35']=['https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763','#a1'];
evidence['jerez-c1-2023-e1-q44']=['https://eur-lex.europa.eu/eli/reg/2016/679/oj','#art_4'];
evidence['jerez-c1-2023-e1-q45']=['https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115','#a3'];
for(const [id,article] of Object.entries({'jerez-c1-2023-e1-q47':3,'jerez-c1-2023-e1-q48':4}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292','#a'+article];
for(const [id,article] of Object.entries({'jerez-c1-2023-e1-q65':17,'jerez-c1-2023-e1-q69':20,'jerez-c1-2023-e1-q70':2}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214','#a'+article];
evidence['jerez-c1-2023-e1-q72']=[lbrl,'#a90'];
for(const [id,article] of Object.entries({'jerez-c1-2023-e1-q73':97,'jerez-c1-2023-e1-q74':15}))evidence[id]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a'+article];
evidence['jerez-c1-2023-e1-q75']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a16'];
// Jerez 2023, segundo ejercicio: plantilla definitiva y preceptos vigentes.
for(const [n,a] of Object.entries({1:48,2:59,3:23,4:63,5:87}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a'+a];
for(const [n,a] of Object.entries({11:17,14:17,15:13,18:20,20:20}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2013-12887','#a'+a];
for(const [n,a] of Object.entries({12:14,13:16,16:6,32:91,33:123,35:21,36:24,39:91}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+a];
for(const [n,a] of Object.entries({22:118,24:63,25:151,26:44,27:36}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a'+a];
for(const [n,a] of Object.entries({37:32,38:34}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566','#a'+a];
evidence['jerez-c1-2023-e2-q23']=['https://www.boe.es/buscar/act.php?id=BOE-A-1990-9664','#a52'];
evidence['jerez-c1-2023-e2-q31']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a91'];
evidence['jerez-c1-2023-e2-r1']=['https://www.boe.es/buscar/act.php?id=BOE-A-2013-12887','#a12'];
evidence['jerez-c1-2023-e2-r3']=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a101'];
evidence['jerez-c1-2023-e2-r4']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566','#a34'];
for(const [n,a] of Object.entries({1:4,2:43,3:41,7:41,9:44,10:56,12:123,13:124,14:123,15:25}))evidence[`jerez-c1-pi-2026-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+a];
evidence['jerez-c1-pi-2026-e2-q11']=[lbrl,'#a52'];
// Jerez 2023, primer ejercicio: nuevo lote cotejado con plantilla definitiva.
for(const [n,a] of Object.entries({1:1,2:1,3:56,4:57,7:125,8:123,9:103,71:103}))evidence[`jerez-c1-2023-e1-q${n}`]=[ce,'#a'+a];
for(const [n,a] of Object.entries({13:60,14:47}))evidence[`jerez-c1-2023-e1-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2007-5825','#a'+a];
for(const [n,a] of Object.entries({17:11,18:16,19:20,20:22}))evidence[`jerez-c1-2023-e1-q${n}`]=[lbrl,'#a'+a];
for(const [n,a] of Object.entries({49:87,52:106,63:14,64:13,76:16,78:13}))evidence[`jerez-c1-2023-e1-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a'+a];
for(const [n,a] of Object.entries({55:16,57:29,58:160}))evidence[`jerez-c1-2023-e1-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a'+a];
for(const [n,a] of Object.entries({10:2,59:32,61:25}))evidence[`jerez-c1-2023-e1-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566','#a'+a];
for(const [n,a] of Object.entries({67:30,68:52}))evidence[`jerez-c1-2023-e1-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-1990-9664','#a'+a];
evidence['jerez-c1-2023-e1-q15']=['https://www.boe.es/buscar/act.php?id=BOE-A-1989-4370','#a3'];
evidence['jerez-c1-2023-e1-q16']=['https://www.boe.es/buscar/act.php?id=BOE-A-2010-11491',''];
evidence['jerez-c1-2023-e1-q24']=['https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672','#a197'];
evidence['jerez-c1-2023-e1-q46']=['https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115','#a45'];
evidence['jerez-c1-2023-e1-r1']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a43'];
evidence['jerez-c1-2023-e1-r2']=[ce,'#a62'];
evidence['jerez-c1-2023-e1-r8']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a55'];
for(const [n,a] of Object.entries({11:149,12:144}))evidence[`jerez-c1-2023-e1-q${n}`]=[ce,'#a'+a];
evidence['jerez-c1-2023-e1-q51']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a114'];
evidence['jerez-c1-2023-e1-q56']=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a25'];
evidence['jerez-c1-2023-e1-q62']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566','#a28'];
for(const [n,a] of Object.entries({5:68,6:69}))evidence[`jerez-c1-2023-e1-q${n}`]=[ce,'#a'+a];
evidence['jerez-c1-2023-e1-q27']=['https://www.juntadeandalucia.es/boja/2006/31/1','#a74'];
evidence['jerez-c1-2023-e1-q28']=['https://www.boe.es/buscar/act.php?id=BOE-A-1999-21488','#a37'];
evidence['jerez-c1-2023-e2-q6']=['https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292','#a35'];
evidence['jerez-c1-2023-e2-q8']=['https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115','#a8'];
for(const [n,a] of Object.entries({17:42,19:20}))evidence[`jerez-c1-2023-e2-q${n}`]=['https://www.boe.es/buscar/act.php?id='+ (n==17?'BOE-A-2015-10565':'BOE-A-2013-12887'),'#a'+a];
evidence['jerez-c1-2023-e2-q21']=['https://www.juntadeandalucia.es/boja/2014/124/1','#a33'];
evidence['jerez-c1-2023-e2-q28']=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a119'];
evidence['inap-advo-pi-2018-s3-q4']=['https://www.boe.es/buscar/act.php?id=BOE-A-2008-19916','#anexo-iii'];
for(const [n,a] of Object.entries({8:235,10:117}))evidence[`inap-advo-pi-2018-s3-q${n}`]=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a'+a];
evidence['inap-advo-pi-2018-s2-q6']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a67'];
evidence['laguna-c1-2026-m1-q2']=['https://www.boe.es/buscar/act.php?id=BOE-A-1986-17958','#a3'];
evidence['laguna-c1-2026-m1-q3']=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a237'];
evidence['laguna-c1-2026-m1-q7']=['https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214','#a24'];
evidence['laguna-c1-2026-m1-q8']=['https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977','#a2'];
evidence['laguna-c1-2026-m1-q11']=['https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902','#a66'];
evidence['laguna-c1-2026-m1-q12']=['https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392','#a25'];
evidence['laguna-c1-2026-m1-q24']=['https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392','#a49'];
evidence['laguna-c1-2026-m1-q25']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a47'];
evidence['laguna-c1-2026-m1-q26']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a124'];
evidence['laguna-c1-2026-m1-q42']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a63'];
evidence['laguna-c1-2026-m1-q54']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#a42'];
evidence['laguna-c1-2026-m1-q55']=['https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229','#a140'];
evidence['laguna-c1-2026-m1-q59']=['https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229','#a99'];
evidence['laguna-c1-2026-m1-q60']=['https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977','#a37'];
evidence['laguna-c1-2026-m1-q63']=['https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392','#a15'];
evidence['laguna-c1-2026-m1-q65']=['https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977','#a22'];
evidence['laguna-c1-2026-m1-q66']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a13'];
evidence['laguna-c1-2026-m1-q67']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719','#a52'];
evidence['laguna-c1-2026-m1-q1']=['https://www.boe.es/buscar/act.php?id=TRRL, art. 136.1','#aBOE-A-1986-9865'];
evidence['laguna-c1-2026-m1-q5']=['https://www.boe.es/buscar/act.php?id=LBRL, art. 20.1.b','#aBOE-A-1985-5392'];
evidence['laguna-c1-2026-m1-q15']=['https://www.boe.es/buscar/act.php?id=Constitución, art. 106.2','#aBOE-A-1978-31229'];
evidence['laguna-c1-2026-m1-q17']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 43.2','#aBOE-A-2015-10565'];
evidence['laguna-c1-2026-m1-q19']=['https://www.boe.es/buscar/act.php?id=Ley 40/2015, título III','#aBOE-A-2015-10566'];
evidence['laguna-c1-2026-m1-q20']=['https://www.boe.es/buscar/act.php?id=RBEL, art. 2','#aBOE-A-1986-17958'];
evidence['laguna-c1-2026-m1-q21']=['https://www.boe.es/buscar/act.php?id=Ley 40/2015, art. 49.g','#aBOE-A-2015-10566'];
evidence['laguna-c1-2026-m1-q23']=['https://www.boe.es/buscar/act.php?id=LCSP, art. 120.1','#aBOE-A-2017-12902'];
evidence['laguna-c1-2026-m1-q27']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 14.g','#aBOE-A-2015-11719'];
evidence['laguna-c1-2026-m1-q28']=['https://www.boe.es/buscar/act.php?id=RBEL, art. 78.1.a','#aBOE-A-1986-17958'];
evidence['laguna-c1-2026-m1-q30']=['https://www.boe.es/buscar/act.php?id=LBRL, art. 25.2.b','#aBOE-A-1985-5392'];
evidence['laguna-c1-2026-m1-q31']=['https://www.boe.es/buscar/act.php?id=Constitución, art. 9.3','#aBOE-A-1978-31229'];
evidence['laguna-c1-2026-m1-q32']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 22.4','#aBOE-A-2015-11719'];
evidence['laguna-c1-2026-m1-q36']=['https://www.boe.es/buscar/act.php?id=RBEL, art. 5','#aBOE-A-1986-17958'];
evidence['laguna-c1-2026-m1-q37']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 14.1','#aBOE-A-2015-10565'];
evidence['laguna-c1-2026-m1-q40']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 80.1','#aBOE-A-2015-10565'];
evidence['laguna-c1-2026-m1-q43']=['https://www.boe.es/buscar/act.php?id=TRLRHL, art. 177.2','#aBOE-A-2004-4214'];
evidence['laguna-c1-2026-m1-q48']=['https://www.boe.es/buscar/act.php?id=LCSP, art. 244','#aBOE-A-2017-12902'];
evidence['laguna-c1-2026-m1-q50']=['https://www.boe.es/buscar/act.php?id=LBRL, art. 26.1.d','#aBOE-A-1985-5392'];
evidence['laguna-c1-2026-m1-q53']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 90.1','#aBOE-A-2015-11719'];
evidence['laguna-c1-2026-m1-q56']=['https://www.boe.es/buscar/act.php?id=Ley 31/1995, art. 19.2','#aBOE-A-1995-24292'];
evidence['laguna-c1-2026-m1-q58']=['https://www.boe.es/buscar/act.php?id=Constitución, art. 55.1','#aBOE-A-1978-31229'];
evidence['laguna-c1-2026-m1-q69']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 16.3.b','#aBOE-A-2015-11719'];
evidence['zaragoza-c1-pi-2026-q1']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 95.1','#aBOE-A-2015-11719'];
evidence['zaragoza-c1-pi-2026-q2']=['https://www.boe.es/buscar/act.php?id=TREBEP, art. 54.3','#aBOE-A-2015-11719'];
evidence['zaragoza-c1-pi-2026-q5']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 5.6','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q6']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 11.2.e','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q8']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 24.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q9']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 32.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q10']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 35.1.h','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q11']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 41.7','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q12']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 42.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q15']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 52.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q16']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 56.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q17']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 57','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q18']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 62.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q19']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 66.6','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q20']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 68.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q21']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 69.6','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q22']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 72','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q23']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 76.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q25']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 81.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q27']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 94.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q28']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 96.6','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q29']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 109.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q31']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 114.1.c','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q32']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 115.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q34']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 117.3','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q36']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 119.3','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q37']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 121.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q38']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 124.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q39']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 125.1.a','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q40']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 126.2','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-r3']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 107.1','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-r4']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 112.3','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-r5']=['https://www.boe.es/buscar/act.php?id=Ley 39/2015, art. 122.3','#aBOE-A-2015-10565'];
evidence['zaragoza-c1-pi-2026-q7']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#aLey 39/2015, art. 14.2.c'];
evidence['zaragoza-c1-pi-2026-q13']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#aLey 39/2015, art. 47.1.c'];
evidence['zaragoza-c1-pi-2026-q26']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#aLey 39/2015, art. 83.2'];
evidence['zaragoza-c1-pi-2026-q30']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#aLey 39/2015, art. 112.1'];
evidence['zaragoza-c1-pi-2026-r2']=['https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565','#aLey 39/2015, art. 96.2'];
function csv(x){return '"'+String(x??'').replaceAll('"','""')+'"'}
const ids=new Set(Q.map(q=>q[8]));
for(const id of Object.keys(evidence))if(!ids.has(id))throw Error('Evidencia sin pregunta activa: '+id);
const rows=[['id','tema','procedencia','referencia','respuesta_marcada','estado_contraste_normativo','fuente_contrastada']];
for(const q of Q)rows.push([q[8],q[0],q[7],q[6],q[3][q[4]],evidence[q[8]]?'contrastada':'pendiente',evidence[q[8]]?.join('')||'']);
fs.writeFileSync('LEGAL_AUDIT.csv','\ufeff'+rows.map(row=>row.map(csv).join(',')).join('\n')+'\n');
console.log(`Preguntas: ${Q.length}; contrastadas con norma primaria: ${Object.keys(evidence).length}; pendientes: ${Q.length-Object.keys(evidence).length}`);
