import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { defaults } from '../src/rules.mjs';

const script = readFileSync(new URL('../FocusWeb.user.js', import.meta.url),'utf8');
const edge = await chromium.launch({channel:'msedge', headless:true, timeout:20000});
console.log('Edge', edge.version());
const failures = [];
const www = 'https://www.bilibili.com/';
const m = 'https://m.bilibili.com/';
const rule = (from,to='') => ({enabled:true,scope:'page',action:to?'redirect':'block',from,to});
const fixtures = (mobile) => `<!doctype html><html><head><script>window.inHead=true</script><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body><div id="app"><nav>导航 <input placeholder="搜索"><a>动态</a><a>收藏</a></nav>
${mobile ? '<div class="m-head"><div class="m-home"><div class="video-list" id="home">首页推荐</div></div></div><div class="m-video2"><div class="video-list" id="related"><div class="card-box">播放推荐</div></div></div>'
  : '<main class="bili-feed4-layout"><div class="recommended-container_floor-aside" id="home">首页推荐</div></main><aside class="right-container"><div class="recommend-list-v1" id="related">播放推荐</div></aside>'}
<video controls style="width:200px;height:120px"></video><div id="playlist">选集</div><div id="comments">评论</div>
</div><script>window.ran=true</script></body></html>`;

async function scenario(name, fn, options = {}) {
  const {mobile=false, cfg=defaults(), closed=false} = options;
  const ctx = await edge.newContext({viewport:mobile?{width:360,height:740}:{width:1280,height:800},
    ...(mobile ? {isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14) Chrome/140 Mobile EdgA/140'} : {})});
  try {
    const page = await ctx.newPage();
    page.setDefaultTimeout(3200);
    const errors = [], requests = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.route('**/*', route => {
      requests.push(route.request().url());
      return route.fulfill({contentType:'text/html; charset=utf-8',body:fixtures(mobile)});
    });
    // 模拟油猴同步值、菜单与标签页回调。只为定位 UI，在部分用例中开放影子根。
    await page.addInitScript({content:`
      window.saved = sessionStorage.getItem("mockSettings") ?? ${JSON.stringify(JSON.stringify(cfg))};
      window.GM_getValue = () => window.saved;
      window.GM_setValue = (k,v) => { window.saved = v; sessionStorage.setItem("mockSettings",v) };
      window.GM_registerMenuCommand = (name,cb) => window.menu = cb;
      window.GM_getTab = cb => queueMicrotask(()=>cb(window.mockTab || {}));
      window.GM_saveTab = (tab,cb) => {window.mockTab=tab;queueMicrotask(cb)};
      ${closed ? '' : 'const original = Element.prototype.attachShadow; Element.prototype.attachShadow = function(){return original.call(this,{mode:"open"})};'}
      ${script}`});
    const button = name => page.getByRole('button',{name,exact:true});
    const visible = async (selector, yes=true) => assert.equal(await page.locator(selector).isVisible(),yes,selector);
    const goto = async url => {
      try { await page.goto(url,{waitUntil:'commit'}); }
      catch(e) { if (!e.message.includes('ERR_ABORTED')) throw e; }
      await page.waitForFunction(() => !!window.menu);
    };
    const route = path => page.evaluate(p => history.pushState(null,'',p),path);
    await fn({page,button,visible,goto,route,requests});
    assert.deepEqual(errors,[]);
    assert(requests.every(x => x.startsWith('https://') && !x.includes('api.bilibili.com')));
    console.log('PASS',name);
  } catch(e) {
    console.error('FAIL',name,e.message.slice(0,800));
    failures.push(name);
  } finally { await ctx.close(); }
}
try {
  for (const mobile of [false,true]) {
    await scenario((mobile?'mobile':'desktop') + ' preset / SPA / dynamic cards / pause',
      async ({page,button,visible,goto,route,requests}) => {
        await goto(mobile ? m : www);
        await page.locator('#app nav').waitFor();
        await visible('#home');
        const press = name => mobile ? button(name).tap() : button(name).click();
        await press('打开 FocusWeb 设置');
        await press('开启专注预设');
        assert.equal(await page.evaluate(()=>JSON.parse(saved).mobileBlock),false);
        assert.equal(await page.evaluate(()=>{const d=document.querySelector('html>div').shadowRoot.querySelector('dialog');return d.scrollWidth<=d.clientWidth && d.clientWidth<=innerWidth}),true);
        await press('关闭');
        await visible('#home',false);
        await visible('#related');
        await page.locator('#home').evaluate(el=>el.replaceWith(el.cloneNode(true)));
        await visible('#home',false);
        await route('/video/BV123/');
        await visible('#home');
        await visible('#related',false);
        for (const s of ['#app nav','nav input','nav a:first-of-type','nav a:last-of-type','video','#playlist','#comments']) await visible(s);
        await page.evaluate(()=>history.replaceState(null,'','/search'));
        await visible('#related');
        await route('/');
        await visible('#home',false);
        await page.evaluate(()=>window.menu());
        await page.getByText('暂停全部功能').click();
        await visible('#home');
        assert.equal(requests.length,1);
      },{mobile});
  }
  await scenario('closed shadow / no unrelated floating button / menu',async({page,goto})=>{
    await goto('https://other.test/');
    await page.locator('#app nav').waitFor();
    assert.equal(await page.locator('html > div').count(),0);
    await page.evaluate(()=>window.menu());
    assert(await page.evaluate(()=>document.activeElement.shadowRoot === null && document.activeElement.parentNode===document.documentElement));
    await page.keyboard.press('Escape');
  },{closed:true});
  await scenario('rule CRUD / URL transitions / unblock / JSON',async({goto,page,button,route,visible})=>{
    await goto('https://other.test/current');
    await page.evaluate(()=>window.menu());
    await button('规则 · 0').click();
    await button('添加规则').click();
    await page.getByLabel('匹配范围').selectOption('prefix');
    await page.getByLabel('来源',{exact:true}).fill('https://other.test/stop');
    await button('保存规则').click();
    await button('编辑').click();
    await page.getByLabel('来源',{exact:true}).fill('https://other.test/halt');
    await button('保存规则').click();
    await button('关闭').click();
    await route('/halt/1');
    await visible('body', false);
    await button('解除这条屏蔽').click();
    await visible('#app nav');
    assert(!await page.evaluate(()=>JSON.parse(saved).rules[0].enabled));
    await page.evaluate(()=>window.menu());
    await button('备份').click();
    await button('导出 JSON').click();
    const area = page.getByLabel('配置 JSON');
    const exported = await area.inputValue();
    await area.fill('{}');
    await button('检查导入').click();
    await page.locator('output.error').waitFor();
    assert.deepEqual(await page.evaluate(()=>JSON.parse(saved)),JSON.parse(exported));
    await area.fill(exported);
    await button('检查导入').click();
    await button('确认覆盖并应用').click();
    await button('规则 · 1').click();
    await button('删除').click();
    await button('确认删除').click();
    assert.equal(await page.evaluate(()=>JSON.parse(saved).rules.length),0);
  });
  await scenario('early block takes priority / mobile viewport',async({goto,page,button,requests})=>{
    await goto(m);
    await button('管理设置').waitFor();
    assert.equal(await page.locator('body').isVisible(),false);
    assert.equal(await page.evaluate(()=>innerWidth),360);
    assert.equal(requests.length,1);
    await button('管理设置').tap();
    await button('编辑').first().waitFor();
    assert.equal(await button('编辑').count(),2);
  },{mobile:true,cfg:{...defaults(),rules:[rule(m,'https://other.test/'),rule(m)]}});
  await scenario('redirect through menu',async({page,goto,button})=>{
    await goto(www);
    await page.evaluate(()=>window.menu());
    await button('规则 · 0').click();
    await button('添加规则').click();
    await page.getByLabel('操作').selectOption('redirect');
    await page.getByLabel('匹配范围').selectOption('page');
    await button('填入本站或当前路径').click();
    await page.getByLabel('目标网址').fill('javascript:alert(1)');
    await button('保存规则').click();
    await page.locator('output.error').waitFor();
    await page.getByLabel('目标网址').fill('https://t.bilibili.com/');
    await button('保存规则').click();
    await page.waitForURL('https://t.bilibili.com/');
  });
  await scenario('mobile-only preset on www',async({goto,button,page})=>{
    await goto(www);
    await button('解除这条屏蔽').tap();
    await page.locator('#app nav').waitFor();
    assert(!await page.evaluate(()=>JSON.parse(saved).mobileBlock));
  },{mobile:true,cfg:{...defaults(),mobileBlock:true}});
  await scenario('desktop with phone setting / rapid bounce guard',async({page,goto,route,button})=>{
    await goto(www);
    await page.locator('#app nav').waitFor();
    await page.evaluate(()=>window.mockTab={start:Date.now(),count:4});
    await route('/go');
    await button('管理设置').waitFor();
    assert.equal(page.url(),www+'go');
  },{cfg:{...defaults(),mobileBlock:true,rules:[rule(www+'go','https://other.test/')]}});
  await scenario('settings survive reload / pin hidden / menu recovery',async({page,goto,button,visible})=>{
    await goto(www);
    await button('打开 FocusWeb 设置').click();
    await page.getByText('隐藏首页推荐',{exact:true}).click();
    await page.getByLabel('浮动按钮').selectOption('none');
    await page.reload();
    await page.locator('#app nav').waitFor();
    await visible('#home',false);
    assert.equal(await button('打开 FocusWeb 设置').count(),0);
    await page.evaluate(()=>window.menu());
    await page.getByLabel('浮动按钮').selectOption('all');
    await button('关闭').click();
    await button('打开 FocusWeb 设置').waitFor();
    await page.evaluate(()=>history.pushState(null,'','/video/BV42'));
    await visible('#related');
  });
  await scenario('enable, disable and reject an imported cycle',async({page,goto,button})=>{
    await goto(www);
    await page.evaluate(()=>window.menu());
    await button('规则 · 1').click();
    const toggle=page.getByRole('checkbox');
    await toggle.click();
    assert(!await page.evaluate(()=>JSON.parse(saved).rules[0].enabled));
    await toggle.click();
    assert(await page.evaluate(()=>JSON.parse(saved).rules[0].enabled));
    await button('备份').click();
    const cycle={...defaults(),rules:[rule(www,m),rule(m,www)]};
    await page.getByLabel('配置 JSON').fill(JSON.stringify(cycle));
    await button('检查导入').click();
    await page.locator('output.error').waitFor();
    assert.match(await page.locator('output').innerText(),/循环/);
    assert.equal(await page.evaluate(()=>JSON.parse(saved).rules.length),1);
  },{cfg:{...defaults(),rules:[rule(m)]}});
} finally { await edge.close(); }
assert.deepEqual(failures,[]);
