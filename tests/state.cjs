const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('dist/index.html','utf8');const js=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
function fn(name){const start=js.indexOf('function '+name+'(');assert(start>=0,name);let brace=js.indexOf('{',start),depth=1,i=brace+1;for(;depth&&i<js.length;i++){if(js[i]==='{')depth++;if(js[i]==='}')depth--;}return js.slice(start,i)}
const q=Function('return '+html.slice(html.indexOf('const Q=')+8,html.indexOf('];\nQ.forEach')+1))();const ctx={localStorage:{getItem:()=>'{invalid'},state:{seen:0,ok:0,touched:[],mistakesByTopic:{},usedByTopic:{}},options:{children:[0,1,2,3].map(()=>({disabled:false,classList:{add(){}}}))},feedback:{innerHTML:''},nextBtn:{style:{}},answers:[],idx:0,deck:[],save(){},reviewLink(){return 'https://example.com'},questionId(x){return x[8]},questionOrigin(){return 'Oficial'},Math};vm.createContext(ctx);
for(const name of ['loadState','optionTextForOrder','answer'])vm.runInContext(fn(name),ctx);
assert.equal(ctx.loadState().seen,0,'broken saved state');
ctx.localStorage.getItem=()=>JSON.stringify({seen:6,ok:2,touched:['1','1',1],usedByTopic:{},mistakesByTopic:{}});assert.equal(ctx.loadState().touched.length,1,'history dedupe');
for(const id of ['sevilla-c1-est-2026-q82','sevilla-c1-est-2026-q24']){const x=q.find(y=>y[8]===id);assert(x);for(const order of [[2,0,1],[1,2,0],[0,2,1]]){const s=ctx.optionTextForOrder(x[3][2],2,order);assert(s.includes('respuestas '+String.fromCharCode(65+order.indexOf(0))+' y '+String.fromCharCode(65+order.indexOf(1))),id+' '+s)}}
const malaga=q.find(y=>y[8]==='malaga-c1-2021-q28');assert(malaga);
assert.equal(ctx.optionTextForOrder(malaga[3][3],3,[2,3,0,1]),'C y A son correctas.');
const sample=q.find(x=>x[8]==='sevilla-c1-est-2026-q24');ctx.deck=[sample];ctx.answer(sample[4]===0?1:0);assert.equal(ctx.state.mistakesByTopic[sample[0]].length,1);ctx.answer(sample[4]);assert.equal(ctx.state.mistakesByTopic[sample[0]].length,0);assert.equal(ctx.state.touched.length,1);assert.equal(ctx.state.seen,2);
console.log('Saved-state recovery, response mapping, mistakes and history: valid');
