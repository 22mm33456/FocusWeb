import { siteFor } from '../src/site.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, decide, validate, parseConfig, matches, quickBlock, reconnect, permanent } from '../src/rules.mjs';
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
  assert(d.button==="all" && !d.home && !d.related);
  assert.equal(biliCSS(d,new URL(a)),'');
  assert.equal(decide(d,new URL(c)).action,'pass');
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
  const run=()=>decide(d,new URL(a));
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
  for(const patch of [{version:3},{button:'hi'},{extra:1},{home:0},{rules:{}},{rules:[null]},
    {rules:[{...page(a,b),enabled:'false'}]},{rules:[{...page(a),scope:'constructor'}]},
    {rules:Array(301).fill(page(a))}]) assert.throws(()=>parseConfig(JSON.stringify({...d,...patch})));
  for (const input of ['{','null','[]','{"__proto__":{}}']) assert.throws(()=>parseConfig(input));
  assert.equal(JSON.stringify(d),before);
});
test('upgrade preserves rules and discards phone restriction',()=>{
  const cfg={...defaults(),version:1,button:'bili',mobileBlock:true,home:true,rules:[page(c),page(a,b)]};
  const upgraded=parseConfig(JSON.stringify(cfg),true);
  assert.deepEqual(upgraded.rules,cfg.rules);
  assert.equal(upgraded.home,true);
  assert.equal(upgraded.button,'all');
  assert(!('mobileBlock' in upgraded));
  assert.equal(decide(upgraded,new URL(b)).action,'bili');
  assert.equal(parseConfig(JSON.stringify({...cfg,button:'none'}),true).button,'none');
});
test('registrable sites, private suffixes, wildcards and exceptions',()=>{
  for(const [name,from] of Object.entries({
    'Www.Bilibili.Com.':'bilibili.com', 'a.example.com.cn':'example.com.cn',
    'video.news.example.co.uk':'example.co.uk', 'sub.one.github.io':'one.github.io',
    'x.t.pages.dev':'t.pages.dev', 'a.b.ck':'a.b.ck', 'a.www.ck':'www.ck',
    'www.city.kawasaki.jp':'city.kawasaki.jp'
  })) assert.deepEqual(siteFor(name),{scope:'domain',from});
  for (const name of ['localhost','127.0.0.1','[::1]','a.my.intranet','co.uk','com.cn','github.io','com','b.ck']) {
    assert.deepEqual(siteFor(name),{scope:'host',from:name});
    assert.doesNotThrow(()=>validate(quickBlock(defaults(),siteFor(name))));
    assert.throws(()=>validate(quickBlock(defaults(),{scope:'domain',from:name})));
  }
});
test('quick block is idempotent and cannot match a sibling tenant',()=>{
  const site=siteFor('sub.one.github.io');
  const d=validate(quickBlock(quickBlock(defaults(),site),site));
  assert.equal(d.rules.length,1);
  for(const name of ['one.github.io','blog.one.github.io']) assert.equal(decide(d,new URL('http://'+name+'/test')).action,'block');
  for(const name of ['two.github.io','otherone.github.io']) assert.equal(decide(d,new URL('https://'+name)).action,'pass');
});
test('absolute deadline, no automatic extension, backup excludes grants',()=>{
  const site=siteFor('www.bilibili.com');
  const d=validate(quickBlock(defaults(),site));
  for (const minutes of [5,15,30,60]) {
    const until=1000+minutes*60000;
    const config=parseConfig(JSON.stringify(reconnect(d,d.rules[0],minutes,1000)),true);
    assert.equal(decide(config,new URL(b),until-1).deadline,until);
    assert.equal(decide(config,new URL(a),until).action,'block');
    assert.throws(()=>reconnect(config,config.rules[0],minutes,until-1));
    assert.throws(()=>parseConfig(JSON.stringify(config)));
    assert.deepEqual(config.rules.map(permanent),d.rules);
    assert.deepEqual(quickBlock(config,site),d);
  }
  for(const bad of [0,1,90,Infinity,null]) assert.throws(()=>reconnect(d,d.rules[0],bad));
});
test('allowance does not skip independent blocks or redirects',()=>{
  const d=validate(quickBlock(settings(page(a,c),page(b)),siteFor('www.bilibili.com')));
  const temp=reconnect(d,d.rules[2],5,0);
  assert.equal(decide(temp,new URL(b),1).restriction.from,b);
  assert.equal(decide(temp,new URL(a),1).to,c);
  const two=reconnect(temp,temp.rules[1],15,2);
  assert.equal(decide(two,new URL(b),3).deadline,300000);
  assert.equal(decide(two,new URL(b),300000).restriction.action,'quick');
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
  assert.equal(src.match(/setTimeout\(/g).length,1);
  assert.match(src,/@run-at\s+document-start/);
});
