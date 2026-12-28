const theme = `
:host { all:initial!important; color-scheme:light; }
* { box-sizing:border-box; }
dialog, .pin, .cover { font:15px/1.55 "Segoe UI","Microsoft YaHei",system-ui,sans-serif;
  color:#152f33; letter-spacing:normal; text-align:left; }
dialog { padding:0; width:min(452px,96vw); max-width:none; max-height:92dvh; border:0;
  background:#f7f9f9; border-radius:20px; box-shadow:0 16px 70px #10282642; }
dialog[open] { display:flex; flex-direction:column; }
dialog::backdrop { background:#0b24356b; }
header, nav, .line, .buttons, .brand { display:flex; align-items:center; gap:10px; }
header, nav { padding:12px 18px; background:white; flex-shrink:0; }
header, .line { justify-content:space-between; }
header { padding-bottom:4px; }
.brand { font-size:19px; font-weight:700; letter-spacing:-.5px; }
.mark { display:grid; place-items:center; width:32px; height:32px; border-radius:11px;
  background:#105b56; color:white; font:bold 20px system-ui; }
nav { padding:0 18px; border-bottom:1px solid #dfe7e6; gap:16px; }
nav button { border-radius:0; border-bottom:3px solid transparent; background:white; color:#516465; }
nav .current { border-color:#0a7669; color:#096154; }
main { overflow-y:auto; overscroll-behavior:contain; padding:16px; min-height:0; }
section { background:white; padding:16px; border:1px solid #e0e8e7; border-radius:14px; }
section+section, p+div, textarea+div, .field+.field, .field+.buttons { margin-top:12px; }
h2, p { margin:0; }
h2 { font-size:16px; margin-bottom:6px; }
p, small { display:block; font-size:13px; color:#526766; overflow-wrap:anywhere; }
b { overflow-wrap:anywhere; }
button, input, select, textarea { font:inherit; color:inherit; }
input:not([type=checkbox]), select, textarea { display:block; width:100%; background:white;
  font-size:16px; border:1px solid #bacbc9; padding:9px; border-radius:9px; margin-top:5px; }
textarea { min-height:170px; font:14px/1.5 monospace; resize:vertical; }
button { border:0; background:#ebf3f2; color:#175d55; padding:8px 13px;
  min-height:44px; font-size:14px; font-weight:600; border-radius:10px; cursor:pointer; }
button:hover { filter:brightness(.96); }
:focus-visible { outline:3px solid #e8a14e; outline-offset:-2px; }
.primary, .pin { background:#08695e; color:white; }
.danger { background:#fff0ed; color:#9c3a2b; }
.field { display:block; font-size:14px; }
.line { min-height:48px; cursor:pointer; }
.line+.line { border-top:1px solid #eaf0ef; }
input[type=checkbox] { flex:none; appearance:none; width:42px; height:25px; border-radius:20px;
  padding:3px; background:#acbcbd; margin:0; cursor:pointer; }
input[type=checkbox]:checked { background:#097568; }
input[type=checkbox]::before { content:''; display:block; height:19px; width:19px; background:white;
  border-radius:50%; box-shadow:0 1px 3px #0002; }
input[type=checkbox]:checked::before { transform:translateX(17px); }
.buttons { flex-wrap:wrap; gap:8px; }
.buttons button { flex:auto; }
output { display:block; padding:12px 18px; background:#daf3e8; color:#155e50;
  font-size:14px; overflow-wrap:anywhere; }
output:empty { display:none; }
output.error { background:#ffece6; color:#942f18; }
.pin { position:fixed; bottom:calc(16px + env(safe-area-inset-bottom)); right:10px;
  z-index:2147483646; border-radius:50%; padding:0; width:44px; text-align:center;
  box-shadow:0 2px 14px #0e42362b; border:2px solid white; font:bold 19px system-ui; }
.cover { position:fixed; inset:0; z-index:2147483647; background:#f3f7f5; padding:24px;
  display:grid; place-items:center; overflow:auto; }
.cover section { width:min(360px,100%); padding:28px; }
.cover h2 { margin:22px 0 6px; font-size:23px; }
.end { display:flex; flex-direction:column; align-items:center; gap:20px;
  background:#181a1b; color:white; font:16px/1.6 Arial,sans-serif; text-align:center;
  padding:clamp(12px,3vh,34px) 18px max(22px,env(safe-area-inset-bottom)); overscroll-behavior:contain; }
.end article { max-width:720px; width:100%; }
.end h1 { margin:0 0 22px; font-size:clamp(23px,4vw,32px); line-height:1.5; }
.end p { font:inherit; color:inherit; margin:16px 0; }
.end ul { display:inline-block; text-align:left; margin:0; padding-left:22px; }
.end li { padding:2px 0; }
.end small { font:14px/1.6 Arial,sans-serif; color:#bbc2c5; }
.end footer { margin-top:auto; width:min(390px,100%); }
.end button { color:#fff; background:transparent; border:1px solid #808486; border-radius:6px; }
.end .manage { border:0; color:#bbc2c5; text-decoration:underline; text-underline-offset:4px; }
.end button:hover, .end button[aria-pressed=true], .end .confirm { color:#181a1b; background:#fff; }
.end .request { min-width:172px; font-size:16px; letter-spacing:2px; }
.end button:disabled { color:#aaa; background:#333; cursor:default; }
.end .times { display:grid; grid-template-columns:repeat(4,1fr); gap:7px; }
.times button { padding:8px 2px; font-weight:400; }
.end .buttons { margin-top:12px; }
.end article, .end footer { flex:none; }
.quick { width:100%; background:#153f3f; color:white; margin-top:10px; }
@media(max-width:530px) {
  .end { font-size:14px; gap:12px; }
  .end p { margin:13px 0; }
}
@media(max-width:530px) {
  dialog { margin:auto auto 0; width:100%; border-radius:20px 20px 0 0; padding-bottom:env(safe-area-inset-bottom); }
  main { padding:12px; }
}
`;

function node(tag, ...parts) {
  const el = document.createElement(tag);
  el.append(...parts);
  return el;
}
function styled(tag, css, ...parts) {
  const el = node(tag, ...parts);
  el.className = css;
  return el;
}
function button(label, run, css = '') {
  const el = styled('button', css, label);
  el.type = 'button';
  el.onclick = run;
  return el;
}
function pick(values, current) {
  const select = node('select');
  for (const [value, label] of Object.entries(values)) select.add(new Option(label, value));
  select.value = current;
  return select;
}
function toggle(label, value, change) {
  const box = node('input');
  box.type = 'checkbox';
  box.checked = value;
  box.onchange = () => {
    if (!change(box.checked)) box.checked = value;
  };
  return styled('label', 'line', label, box);
}
const brand = () => styled('div', 'brand', styled('span','mark','F'), 'FocusWeb');
const row = (...items) => styled('div','buttons', ...items);
const field = (name, el) => styled('label','field', name, el);

function createPanel(root, read, write) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(theme);
  root.adoptedStyleSheets = [sheet];
  const main = node('main');
  const status = node('output');
  const nav = node('nav');
  const dialog = node('dialog', node('header', brand(), button('关闭', () => dialog.close())),
    nav, main, status);
  dialog.setAttribute('aria-label','FocusWeb 设置');
  root.append(dialog);
  const pin = button('F', () => open(), 'pin');
  pin.setAttribute('aria-label','打开 FocusWeb 设置');
  pin.title = 'FocusWeb 设置';
  let cover, tab = 0;
  function message(text, error = false) {
    status.className = error ? 'error' : '';
    status.textContent = text;
  }
  function save(next, notice = '已保存') {
    const scroll = main.scrollTop;
    try { write(validate(next)); }
    catch (error) { message(error.message, true); return false; }
    display(tab);
    main.scrollTop = scroll;
    message(notice);
    return true;
  }
  function display(index) {
    tab = index;
    message('');
    const cfg = read();
    nav.replaceChildren(...['专注','规则 · ' + cfg.rules.length,'备份'].map((name, i) =>
      button(name, () => display(i), i === tab ? 'current' : '')));
    main.replaceChildren();
    main.scrollTop = 0;
    if (tab === 1) return rules(cfg);
    if (tab === 2) return backup(cfg);
    const setting = (key, label) => toggle(label, cfg[key], v => save({...cfg, [key]:v}));
    const scope = pick({bili:'仅 B 站', all:'所有网站', none:'隐藏浮钮'}, cfg.button);
    scope.onchange = () => save({...cfg, button:scope.value});
    const site = siteFor(location.hostname);
    const active = cfg.rules.find(r => r.action === 'quick' && r.enabled && r.from === site.from && r.scope === site.scope);
    const quick = node('section',node('b',site.from),
      node('p', (site.scope === 'domain' ? '含所有子域' : '仅当前主机') +
        (cfg.paused ? ' · 屏蔽时将恢复全部功能' : ' · 持续生效，可申请限时重连')));
    if (active?.until > Date.now() && !cfg.paused) {
      quick.append(node('p','临时访问至 ' + new Date(active.until).toLocaleTimeString()));
    }
    quick.append(button('快捷屏蔽当前网站', () => {
      if (save(quickBlock(cfg,site))) dialog.close();
    },'quick'));
    main.append(
      quick,
      node('section', setting('paused','暂停全部功能'),
        node('p', cfg.paused ? '已暂停，恢复后按原配置运行。' : '更改立即保存，并同步到本机其他标签页。')),
      node('section', node('h2','哔哩哔哩'), node('p','专注预设会隐藏两类推荐，保留搜索和播放。'),
        row(button('开启专注预设', () => save({...cfg, home:true, related:true},
          cfg.paused ? '预设已保存，当前仍暂停。' : '已开启两类推荐隐藏。'), 'primary')),
        setting('home','隐藏首页推荐'), setting('related','隐藏播放页相关推荐')),
      node('section', field('浮动按钮',scope), node('p','隐藏后可从油猴菜单重新打开设置。')));
  }
  function rules(cfg) {
    main.append(node('section', node('p','屏蔽优先。同一地址命中多条重定向时，按列表顺序取第一条。'),
      row(button('添加规则', () => edit(cfg), 'primary'))));
    if (!cfg.rules.length) main.append(node('section',node('p','还没有规则。可以屏蔽一个站点，或把首页跳转到关注动态。')));
    cfg.rules.forEach((rule, i) => {
      const change = patch => save({...cfg, rules:cfg.rules.map((r,j) => i === j ? {...permanent(r),...patch} : r)});
      const item = node('section', toggle(({quick:'快捷屏蔽',block:'屏蔽',redirect:'重定向'})[rule.action] +
        ' · ' + scopes[rule.scope], rule.enabled, v => change({enabled:v})), node('b',rule.from));
      if (rule.until > Date.now()) item.append(node('p','临时访问至 ' + new Date(rule.until).toLocaleString()),
        button('立即恢复屏蔽', () => change({})));
      if (rule.to) item.append(node('p','→ ' + rule.to));
      const actions = row();
      if (rule.action !== 'quick') actions.append(button('编辑', () => edit(cfg, i)));
      actions.append(button('删除', () => {
        actions.replaceChildren(button('确认删除', () => save({...cfg, rules:cfg.rules.filter((_,j) => i !== j)}),
          'danger'), button('取消', () => display(1)));
      }, 'danger'));
      item.append(actions);
      main.append(item);
    });
  }
  function edit(cfg, index = -1) {
    message('');
    const old = cfg.rules[index] || {action:'block',scope:'host',from:'',to:'',enabled:true};
    const action = pick({block:'屏蔽',redirect:'重定向'},old.action);
    const scope = pick(scopes,old.scope);
    const from = node('input'), to = node('input');
    for (const input of [from,to]) {
      input.type = 'text'; input.autocomplete = 'off'; input.spellcheck = false;
      input.autocapitalize = 'none'; input.inputMode = 'url';
    }
    from.value = old.from;
    to.value = old.to;
    to.placeholder = 'https://t.bilibili.com/';
    const hint = node('small');
    const target = field('目标网址',to);
    const hostMode = () => ['host','domain'].includes(scope.value);
    function sync() {
      target.style.display = action.value === 'block' ? 'none' : 'block';
      hint.textContent = {
        host:'仅匹配填写的主机，含所有路径和端口。',
        domain:'例如 bilibili.com 同时匹配 www 和 m 子域。',
        page:'路径完全相同。未填的参数和锚点不参与匹配。',
        prefix:'按路径段匹配。/video 可匹配 /video/123，不能匹配 /videos。'
      }[scope.value];
      from.placeholder = hostMode() ? 'www.bilibili.com' : 'https://www.bilibili.com/';
    }
    action.onchange = sync;
    scope.onchange = sync;
    sync();
    main.replaceChildren(node('section',node('h2', index < 0 ? '添加规则' : '编辑规则'),
      field('操作',action),field('匹配范围',scope),field('来源',from),hint,
      row(button('填入本站或当前路径', () => {
        from.value = hostMode() ? location.hostname : location.origin + location.pathname;
      })), target,
      row(button('取消', () => display(1)),button('保存规则', () => {
        const list = [...cfg.rules];
        list[index < 0 ? list.length : index] = {action:action.value,scope:scope.value,
          from:from.value,to:action.value === 'redirect' ? to.value : '',enabled:old.enabled};
        save({...cfg,rules:list});
      },'primary'))));
    main.scrollTop = 0;
  }
  function backup(cfg) {
    const area = node('textarea');
    area.setAttribute('aria-label','配置 JSON');
    area.spellcheck = false;
    area.placeholder = '在此粘贴 JSON，或点导出后复制。';
    area.autocomplete = 'off';
    const preview = node('div');
    area.oninput = () => { preview.replaceChildren(); message(''); };
    main.append(node('section',node('h2','本地备份'),node('p','配置可能包含私人网址，请妥善保管。只导入可信来源的配置。'),
      area, row(button('导出 JSON', () => {
        area.value = JSON.stringify({...cfg,rules:cfg.rules.map(permanent)},null,2);
        area.oninput(); area.focus(); area.select();
        message('已选中配置，可复制到本地保存。');
      }),button('检查导入', () => {
        try {
          const next = parseConfig(area.value);
          const count = next.rules.filter(r => r.enabled && r.action === 'redirect').length;
          message('');
          preview.replaceChildren(node('p','将覆盖全部设置。共 ' + next.rules.length + ' 条规则，'
            + count + ' 条跳转启用。导入会结束当前临时授权。'),
            button('确认覆盖并应用', () => save(next,'导入成功。'),'danger'));
        } catch (e) { preview.replaceChildren(); message(e.message,true); }
      },'primary')),preview));
  }
  function open(index = 0) {
    display(index);
    if (!dialog.open) dialog.showModal();
  }
  dialog.onclose = () => { if (!dialog.open) main.replaceChildren(); };
  for (const type of ['keydown','keyup','keypress','input','paste','copy','cut']) {
    root.addEventListener(type, e => e.stopPropagation());
  }
  function limit(rule) {
    const pair = (zh,en) => node('p',zh,node('br'),node('span',en));
    const scope = rule.scope === 'domain' ? rule.from + ' 及其子域' :
      rule.scope === 'host' ? rule.from : location.hostname + ' · ' + scopes[rule.scope];
    const footer = node('footer');
    function request() {
      const apply = button('确认重连', () => {
        try { write(validate(reconnect(read(),rule,chosen))); }
        catch (e) { note.textContent = e.message; }
      },'confirm');
      apply.disabled = true;
      let chosen;
      const note = node('small','仅对本条规则生效，到期自动断开。');
      const choices = styled('div','times');
      for (const minutes of durations) {
        const choice = button(minutes + ' 分钟', () => {
          chosen = minutes;
          for (const child of choices.children) child.setAttribute('aria-pressed',String(child === choice));
          apply.disabled = false;
        });
        choice.setAttribute('aria-pressed','false');
        choices.append(choice);
      }
      footer.replaceChildren(node('b','请选择允许访问的时间'),note,choices,
        row(button('取消',() => restore(true)),apply));
      choices.firstChild.focus();
      footer.scrollIntoView({block:'nearest'});
    }
    function restore(focus) {
      const trigger = button('申请重连',request,'request');
      footer.replaceChildren(trigger);
      if (focus) trigger.focus();
    }
    restore(false);
    const article = node('article',
      node('h1','今天就到这里吧。',node('br'),'The End of the Internet'),
      pair('你已经翻到了本站的最后一页。','You’ve reached the last page of this site.'),
      pair('这里没有下一条，也不用再往下滑了。','There’s nothing more to scroll through.'),
      pair('把接下来的几分钟留给自己吧。','Take the next few minutes for yourself.'),
      node('ul',node('li','去窗边看看远处 · Look out the window'),
        node('li','喝一杯水 · Have a glass of water'),
        node('li','翻几页书 · Read a few pages')),
      pair('等你想好要做什么，再回来。','Come back when you know what you’re here for.'),
      node('small','当前网站 · ' + location.hostname),
      node('small',(rule.action === 'quick' ? '快捷屏蔽' : '屏蔽规则') + ' · ' + scope),
      button('管理设置',() => open(1),'manage'));
    return styled('div','cover end',article,footer);
  }
  function show(showPin, blocked, warning = '') {
    pin.remove();
    cover?.remove();
    if (blocked) {
      if (dialog.open && !cover?.classList.contains('end')) dialog.close();
      cover = limit(blocked);
      root.append(cover);
    } else if (warning) {
      cover = styled('div','cover', node('section',brand(),node('h2','已停止跳转'),
        node('p',warning),row(button('管理设置', () => open(1)))));
      root.append(cover);
    } else {
      cover = null;
      if (showPin) root.append(pin);
    }
  }
  return {open,show,sync:() => { if (dialog.open) display(tab); }};
}
