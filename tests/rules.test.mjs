import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, decide, validate, parseConfig, matches } from '../src/rules.mjs';
import { biliCSS } from '../src/bili.mjs';
import { readFileSync } from 'node:fs';
const rule = (scope,from,to='') => ({enabled:true,action:to?'redirect':'block',scope,from,to});
const page = (x,y) => rule('page',x,y);
const settings = (...rules) => validate({...defaults(),rules});
const testURL = (r,x) => matches(settings(r).rules[0],new URL(x));
const a='https://www.bilibili.com/', b='https://t.bilibili.com/', c='https://example.org/';

test('defaults require explicit opt-in',()=>{
  const d=defaults();
  assert.deepEqual(d.rules,[]);
  assert(!d.mobileBlock && !d.home && !d.related);
  assert.equal(biliCSS(d,new URL(a)),'');
  assert.equal(decide(d,new URL(c),false).action,'pass');
});
test('host, domain, IDN and label boundaries',()=>{
  const r=rule('domain','BiliBili.com.');
  for (const x of [a,b,'https://bilibili.com','http://a.b.bilibili.com.:80/p']) assert(testURL(r,x));
  for (const x of ['https://notbilibili.com/','https://bilibili.com.example.org/','https://bilibili.com@example.org/']) assert(!testURL(r,x));
  assert(!testURL(rule('host','bilibili.com'),a));
  assert(testURL(rule('host','例子.测试'),'https://例子.测试:8888/x'));
});
test('page preserves origin, path, optional search and hash',()=>{
  assert(testURL(page(a),a+'?x=1#x'));
  for (const x of [a+'abc',b,'http://www.bilibili.com/','https://www.bilibili.com:8000/']) assert(!testURL(page(a),x));
  assert(testURL(page(a+'?x=1'),a+'?x=1#a'));
  assert(!testURL(page(a+'?x=1'),a+'?x=12'));
  assert(!testURL(page(a+'#a'),a+'#b'));
  assert(testURL(page(a+'中文'),a+'中文'));
});
test('prefix uses path segment boundaries',()=>{
  const r=rule('prefix',a+'video');
  for (const p of ['video','video/','video/a?x#b']) assert(testURL(r,a+p));
  for (const p of ['videos','video%2Fx','video/../private']) assert(!testURL(r,a+p));
  assert(!testURL(r,b+'video/1'));
  assert.throws(()=>settings(rule('prefix',c+'?x')));
});
test('block > redirect > cleanup, pause and first enabled redirect',()=>{
  const jump=page(a,b), block=rule('domain','bilibili.com');
  const d=settings(jump,block);
  const run=()=>decide(d,new URL(a),false);
  assert.equal(run().action,'block');
  d.rules[1].enabled=false;
  assert.equal(run().to,b);
  d.rules[0].enabled=false;
  assert.equal(run().action,'bili');
  d.paused=true;
  assert.equal(run().action,'pass');
  assert.equal(decide(settings(jump,rule('host','www.bilibili.com',c)),new URL(a)).to,b);
});
test('redirect rejects direct, normalized, prefix and indirect loops',()=>{
  for (const r of [page(a,a),page(a,a+'?x'),page(a,'HTTPS://WWW.BILIBILI.COM:443/x/..'),
    rule('prefix',a+'x',a+'x/y'),rule('domain','bilibili.com',b)]) assert.throws(()=>settings(r),/循环/);
  assert.throws(()=>settings(page(a,b),page(b,c),page(c,a)),/循环/);
  assert.throws(()=>settings(page(a,b),rule('host','t.bilibili.com',a)),/循环/);
  const d=settings(page(a,b),{...page(b,a),enabled:false});
  d.rules[1].enabled=true;
  assert.throws(()=>validate(d),/循环/);
  assert.doesNotThrow(()=>settings(page(a,b),page(b,c)));
});
test('unsafe schemes, credentials, bad hosts and duplicates rejected',()=>{
  for(const x of ['javascript:alert(1)','data:text/html,hi','file:///tmp','//example.org','https://','https:///x',
    'https://a@b.org/','https://a:b@b.org/','https://a.org\\x','http://a b.org/','https://*.org/']) {
    assert.throws(()=>settings(page(a,x)));
    assert.throws(()=>settings(page(x)));
  }
  for (const h of ['','*.com','-a.org','a..org','a.org:80','https://a.org','a.org/a','a.org@b.org']) assert.throws(()=>settings(rule('domain',h)));
  assert.throws(()=>settings(page(a,b),page(a,c)));
});
test('JSON roundtrip, strict validation and no mutation on failure',()=>{
  const d=settings(page(a,b),rule('domain','例子.测试'));
  const before=JSON.stringify(d);
  assert.deepEqual(parseConfig(before),d);
  for(const patch of [{version:2},{button:'hi'},{extra:1},{home:0},{rules:{}},{rules:[null]},
    {rules:[{...page(a,b),enabled:'false'}]},{rules:[{...page(a),scope:'constructor'}]},
    {rules:Array(301).fill(page(a))}]) assert.throws(()=>parseConfig(JSON.stringify({...d,...patch})));
  for (const input of ['{','null','[]','{"__proto__":{}}']) assert.throws(()=>parseConfig(input));
  assert.equal(JSON.stringify(d),before);
});
test('mobile setting and website scope',()=>{
  const cfg={...defaults(),mobileBlock:true};
  for(const url of [a,b,'https://m.bilibili.com/video/BV1']) {
    assert.equal(decide(cfg,new URL(url),true).action,'block');
    assert.equal(decide(cfg,new URL(url),false).action,'bili');
  }
  assert.equal(decide(cfg,new URL('https://evilbilibili.com'),true).action,'pass');
});
test('home and related are independent, scoped to applicable routes',()=>{
  for(const base of [a,'https://m.bilibili.com/']){
    const home={...defaults(),home:true}, related={...defaults(),related:true};
    assert(biliCSS(home,new URL(base+'?x')));
    assert(!biliCSS(related,new URL(base)));
    assert(biliCSS(related,new URL(base+'video/BV1')));
    assert(!biliCSS(home,new URL(base+'video/BV1')));
    for (const url of [b,base+'search',base+'favlist',base+'dynamic','https://search.bilibili.com/',c])
      assert.equal(biliCSS({...home,related:true},new URL(url)),'');
  }
});
test('no remote dependencies, network clients, or periodic timers',()=>{
  const src=readFileSync(new URL('../FocusWeb.user.js',import.meta.url),'utf8');
  assert.doesNotMatch(src,/@require|@connect|GM_xmlhttpRequest|fetch\s*\(|XMLHttpRequest|setInterval|WebSocket|sendBeacon/);
  assert.doesNotMatch(src,/setTimeout/);
  assert.match(src,/@run-at\s+document-start/);
});
