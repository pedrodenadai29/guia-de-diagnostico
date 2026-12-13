'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=fs.readFileSync('sw.js','utf8');
function setup({cached,network,failWrite=false}={}){
  const listeners={}, shell=[], writes=[];
  const cache={
    addAll:async paths=>shell.push(...paths),
    match:async()=>cached,
    put:async(req,response)=>{
      if(failWrite)throw Error('quota');
      writes.push([req.url,await response.text()]);
    }
  };
  const scope={
    self:{addEventListener:(name,fn)=>listeners[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},
    caches:{open:async()=>cache,match:async()=>cached,keys:async()=>[]},
    fetch:network||(()=>Promise.reject(Error('offline'))),
    URL,Response,Promise,setTimeout,console:{warn(){}}
  };
  vm.runInNewContext(code,scope,{timeout:1000});
  function event(name,request){
    let result, tasks=[];
    listeners[name]({request,respondWith:p=>result=p,waitUntil:p=>tasks.push(p)});
    return {result,tasks};
  }
  return {event,shell,writes};
}
test('instala recursos locais essenciais, incluindo ícones e manifesto',async()=>{
  const ctx=setup();
  await Promise.all(ctx.event('install').tasks);
  for(const path of ['./index.html','./style.css','./script.js','./lucide.min.js','./manifest.json','./favicon.svg']){
    assert.ok(ctx.shell.includes(path),path);
    assert.ok(fs.existsSync(path),path);
  }
});
test('resposta de rede permanece disponível quando armazenamento falha',async()=>{
  const ctx=setup({network:async()=>new Response('rede'),failWrite:true});
  const e=ctx.event('fetch',new Request('https://example.test/script.js'));
  assert.equal(await (await e.result).text(),'rede');
});
test('falha offline sem cache retorna uma resposta válida',async()=>{
  const ctx=setup();
  const e=ctx.event('fetch',new Request('https://example.test/script.js'));
  assert.equal((await e.result).type,'error');
});
test('asset em cache prolonga a atualização de fundo',async()=>{
  const ctx=setup({cached:new Response('anterior'),network:async()=>new Response('novo')});
  const e=ctx.event('fetch',new Request('https://example.test/script.js'));
  assert.equal(await (await e.result).text(),'anterior');
  assert.equal(e.tasks.length,1);
  await Promise.all(e.tasks);
  assert.deepEqual(ctx.writes,[['https://example.test/script.js','novo']]);
});
