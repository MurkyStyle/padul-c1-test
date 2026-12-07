const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('dist/index.html','utf8');const js=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');new vm.Script(js);
const Q=Function('return '+html.slice(html.indexOf('const Q=')+8,html.indexOf('];\nQ.forEach')+1))();
Q.forEach(q=>q[0]=String(q[0]));
const links=Function('return '+html.slice(html.indexOf('const REVIEW_LINKS=')+'const REVIEW_LINKS='.length,html.indexOf('};\nfunction reviewLink')+1))();
function fn(name){const start=js.indexOf('function '+name+'(');assert(start>=0,name);let brace=js.indexOf('{',start),depth=1,i=brace+1;for(;depth&&i<js.length;i++){if(js[i]==='{')depth++;if(js[i]==='}')depth--;}return js.slice(start,i)}
const ctx={Q,REVIEW_LINKS:links,TEST_SIZE:20,state:{usedByTopic:{},mistakesByTopic:{}},selectedTopic:'1',mode:'',deck:[],idx:0,answers:[],alert:()=>{},showScreen:()=>{},save:()=>{},renderQ:()=>{},Math};vm.createContext(ctx);
for(const name of ['reviewLink','isOfficial','questionId','shuffle','optionTextForOrder','shuffleAnswers','pickQuestions','allMistakes','start'])vm.runInContext(fn(name),ctx);
ctx.selectedTopic='';ctx.start('exam');assert.equal(ctx.deck.length,80,'simulacro de 80');assert.equal(new Set(ctx.deck.map(q=>q[8])).size,80,'sin duplicados en simulacro');assert.equal(new Set(ctx.deck.map(q=>q[0])).size,40,'todos los temas en simulacro');for(let n=1;n<=40;n++)assert.equal(ctx.deck.filter(q=>q[0]===String(n)).length,2,'dos preguntas del tema '+n);
const pending=Q.filter(q=>['1','2','39'].includes(q[0])).slice(0,5);for(const q of pending)(ctx.state.mistakesByTopic[q[0]]??=[]).push(q[8]);ctx.start('allMistakes');assert.equal(ctx.deck.length,pending.length,'todos los fallos sin límite');assert.equal(new Set(ctx.deck.map(q=>q[8])).size,pending.length,'fallos sin repetir');assert.equal(ctx.allMistakes().length,pending.length,'fallos globales guardados');
for(let n=1;n<=40;n++){ctx.selectedTopic=String(n);let seen=new Set(),pool=Q.filter(q=>q[0]===String(n));for(let t=0;t<Math.ceil(pool.length/20)+2;t++){ctx.start('topic');assert.equal(ctx.deck.length,20,'deck length '+n);const ids=ctx.deck.map(q=>q[8]);assert.equal(new Set(ids).size,20,'repeat in test '+n);for(const q of ctx.deck){assert(q[4]>=0&&q[4]<q[3].length);assert(q[3].every(x=>typeof x==='string'));}ids.forEach(id=>seen.add(id));}assert.equal(seen.size,pool.length,'coverage '+n+' '+seen.size+'/'+pool.length);}
for(const q of Q)assert(ctx.reviewLink(q),'link '+q[8]);
for(const q of Q.filter(x=>/anteriores|respuestas? [A-D] y [A-D]|opciones? [A-D] y [A-D]/i.test(x[3].join(' '))))for(let j=0;j<20;j++){const v=ctx.shuffleAnswers(q);assert(!v[3].some(x=>/\\b(?:las|los|de las|de los) anteriores\\b/i.test(x)),'position token '+q[8]);}
const byId=new Map(Q.map(q=>[q[8],q]));
assert.equal(byId.get('inap-advo-l-2023-extra-q13')[4],0);
assert.equal(byId.get('inap-advo-l-2025-extra-q9')[4],1);
for(const id of ['inap-advo-l-2025-q3','inap-advo-l-2025-extra-q1','official-legacy-93','las-gabias-c1-2024-q2','junta-c21000-2025-q67'])assert(!byId.has(id),'excluded question '+id);
console.log(JSON.stringify({questions:Q.length,topics:40,links:Q.length,cycleCoverage:'all',syntax:'valid'}));





