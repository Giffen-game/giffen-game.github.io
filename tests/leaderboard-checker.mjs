// The service binding checks existing verdicts without calling the model or writing KV.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const source=await readFile(new URL('../worker/ai-checker.js',import.meta.url),'utf8');
const {default:checker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const url='https://bank.test/bank.json', values=new Map();
globalThis.fetch=async target=>{
  assert.equal(String(target),url);
  return Response.json({revs:{5:[{id:7,h:'hash',ans:[],no:['excluded']}] }});
};
const env={BANK_URL:url,VERDICTS:{getWithMetadata:async key=>values.get(key)||{value:null,metadata:null}}};
const ask=async(a,c='',extra={})=>(await checker.fetch(new Request('https://checker/board-verdict',{method:'POST',body:JSON.stringify({id:7,rev:5,h:'hash',a,c,...extra})}),env,{})).json();
values.set('v:5:7:hash:example',{value:{verdict:'new'},metadata:{o:'exampel'}});
assert.deepEqual(await ask('Example'),{confirmed:true});
assert.deepEqual(await ask('exampel','example'),{confirmed:true});
assert.deepEqual(await ask('something else','example'),{confirmed:false});
assert.deepEqual(await ask('never checked'),{confirmed:false});
assert.deepEqual(await ask('excluded','example'),{confirmed:false});
assert.deepEqual(await ask('example','',{h:'old'}),{confirmed:false});
console.log('PASS: original and corrected checker answers, unrelated corrections, missing verdicts, blocked answers and stale bank signatures.');
