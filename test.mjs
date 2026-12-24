/* Offline tests of the actual app's pure rehearsal algorithms. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const el=()=>({classList:{toggle(){}},style:{},hidden:false});
const fakeDocument={getElementById:()=>el(),documentElement:el(),addEventListener(){}};
const fakeStorage={getItem:()=>null,setItem(){}};
let source=fs.readFileSync(new URL('./app.js',import.meta.url),'utf8').replace(/^import .*?;\n/,'').replace(/\nconnect\(\);\s*$/,'');
source += `
mode='demo';role='owner';eid='ens';ensembles=[{id:'ens',name:'Fictional Ensemble'}];
records=[
{id:'p',ensemble_id:'ens',category:'repertoire',title:'Fictional Work',payload:{measureCount:16},updated_at:'2026-01-01T00:00:00Z'},
{id:'older',ensemble_id:'ens',category:'annotation',title:'Old',payload:{pieceId:'p',start:3,end:8,section:'Full ensemble',readiness:'critical',Notes:'Old concern',issue:'Rhythm'},updated_at:'2026-01-02T00:00:00Z'},
{id:'newer',ensemble_id:'ens',category:'annotation',title:'New',payload:{pieceId:'p',start:5,end:6,section:'Full ensemble',readiness:'ready',Notes:'Fixed'},updated_at:'2026-01-03T00:00:00Z'},
{id:'section',ensemble_id:'ens',category:'annotation',title:'Section',payload:{pieceId:'p',start:5,end:6,section:'Trumpets',readiness:'needs',Notes:'Needs articulation'},updated_at:'2026-01-04T00:00:00Z'},
{id:'other',ensemble_id:'different',category:'repertoire',title:'Other',payload:{measureCount:5}}
];
globalThis.result={summary:summarize(pieces()[0]),map:measureMap(pieces()[0]).map(x=>x.status),section:measureMap(pieces()[0],'Trumpets').map(x=>x.status),groups:unresolved().map(x=>[x.start,x.end,x.status,x.section]),count:pieces().length,escaped:esc('<script>'),trend:readinessTrend(),today:dashboard().includes('Fictional Work')};
`;
const context={document:fakeDocument,localStorage:fakeStorage,window:{},console,addEventListener(){},setTimeout,clearTimeout,Date};
vm.createContext(context);vm.runInContext(source,context);
const r=JSON.parse(JSON.stringify(context.result));
assert.equal(r.count,1);assert.equal(r.summary.total,16);assert.equal(r.summary.ready,2);assert.equal(r.summary.attention,4);assert.equal(r.summary.percent,13);assert.equal(r.map[4],'ready');assert.equal(r.section[4],'needs');assert.deepEqual(r.groups,[[3,4,'critical','Full ensemble'],[7,8,'critical','Full ensemble'],[5,6,'needs','Trumpets']]);assert.equal(r.escaped,'&lt;script&gt;');assert.match(r.trend,/13%/);assert.equal(r.today,true);
let ts=fs.readFileSync(new URL('./tools.js',import.meta.url),'utf8').replaceAll('export function','function');
ts+='\n globalThis.pitchResult=[pitch(Float32Array.from({length:8192},(_,i)=>0.4*Math.sin(2*Math.PI*440*i/48000)),48000),pitch(Float32Array.from({length:8192},(_,i)=>0.4*Math.sin(2*Math.PI*41.2*i/48000)),48000),pitch(new Float32Array(8192),48000)];';
const pitchContext=vm.createContext({console,Float32Array});vm.runInContext(ts,pitchContext);
assert.ok(Math.abs(pitchContext.pitchResult[0]-440)<2);assert.ok(Math.abs(pitchContext.pitchResult[1]-41.2)<1);assert.equal(pitchContext.pitchResult[2],0);
console.log('PASS: ensemble isolation, range chronology, readiness calculations, section independence, unresolved split ranges, historical trend, dashboard, escaping, 440 Hz / bass E1 pitch detection and silence.');
console.log('Synthetic detected pitches:',pitchContext.pitchResult);
const agenda = vm.runInContext(`
records.push(...[['ens','Old'],['ens','<Updated>'],['other','Private']].map(([ensemble_id,title],i)=>({
  ensemble_id,title,category:'rehearsal',updated_at:'2026-01-0'+(i+1),payload:{'Timed agenda':'<note>'}
})));
savedAgenda()`,context);
assert.match(agenda,/&lt;Updated&gt;/);
assert.match(agenda,/&lt;note&gt;/);
assert.doesNotMatch(agenda,/Old|Private/);
