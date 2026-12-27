if (window.top !== window || !/^https?:$/.test(location.protocol)) return;

const storageKey = 'focusweb.settings.v1';
const mobile = !!navigator.userAgentData?.mobile || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
let config, raw, corrupt;
let ui, host, cleaner, curtain, waiting, bodyWait, lastURL, stopped = false, epoch = 0;
const read = () => config;

function load() {
  raw = GM_getValue(storageKey, '');
  try {
    config = raw === '' ? defaults() : parseConfig(raw);
    corrupt = false;
  } catch {
    config = defaults();
    corrupt = true;
  }
}
function write(next) {
  if (GM_getValue(storageKey, '') !== raw) {
    throw Error('其他标签页已更改配置，请刷新本页再编辑。');
  }
  if (corrupt && !confirm('本地配置损坏，将覆盖为当前设置。继续吗？')) throw Error('已取消。');
  const value = JSON.stringify(next);
  GM_setValue(storageKey, value);
  raw = value;
  config = next;
  corrupt = false;
  apply();
}

function panel() {
  if (!ui) {
    host = document.createElement('div');
    ui = createPanel(host.attachShadow({mode:'closed'}), read, write);
  }
  if (!host.isConnected) document.documentElement.append(host);
  return ui;
}

function sheet(previous, css) {
  if (!css) {
    if (previous) document.adoptedStyleSheets = document.adoptedStyleSheets.filter(s => s !== previous);
    return null;
  }
  const active = previous || new CSSStyleSheet();
  active.replaceSync(css);
  if (!document.adoptedStyleSheets.includes(active)) {
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, active];
  }
  return active;
}

function redirect(rule, ticket) {
  // 站点可能把目标又送回来源。标签页中只保留限速计数，不记录网址。
  const valid = () => ticket === epoch && location.href === lastURL;
  GM_getTab(tab => {
    if (!valid()) return;
    const now = Date.now();
    if (!tab.start || now - tab.start > 10000 || now < tab.start) {
      tab.start = now;
      tab.count = 0;
    }
    if (++tab.count > 4) {
      panel().show(false, null, '短时间内跳转过多。请检查重定向规则，或暂停后继续。');
      return;
    }
    GM_saveTab(tab, () => {
      if (valid()) location.replace(rule.to);
    });
  });
}

function apply() {
  const ticket = ++epoch;
  lastURL = location.href;
  const url = new URL(lastURL);
  const result = decide(config, url, mobile);
  const block = result.action === 'block';
  const pin = config.button === 'all' || (config.button === 'bili' &&
    /(^|\.)bilibili\.com\.?$/.test(url.hostname));
  if (!block && stopped) {
    location.reload();
    return;
  }
  cleaner = sheet(cleaner, result.action === 'bili' ? biliCSS(config, url) : '');
  curtain = sheet(curtain, block ? 'html{overflow:hidden!important;background:#f3f7f5!important} html>body{display:none!important}' : '');
  if (!block && !pin && !ui && result.action === 'pass') return;
  if (!document.documentElement) return onRoot(apply);
  bodyWait?.disconnect();
  bodyWait = null;
  if (block) {
    // 过早停止解析会让 Edge 不再绘制首帧。正文从注入起已隐藏，
    // 只在解析器建立 body 后尝试停止尚未完成的加载。
    if (document.readyState === 'loading' && !stopped) {
      const stop = () => {
        if (!document.body) return;
        bodyWait?.disconnect();
        bodyWait = null;
        if (ticket !== epoch || document.readyState !== 'loading') return;
        stopped = true;
        window.stop();
      };
      if (document.body) stop();
      else {
        bodyWait = new MutationObserver(stop);
        bodyWait.observe(document.documentElement,{childList:true});
        document.addEventListener('DOMContentLoaded', () => {
          if (ticket === epoch) { bodyWait?.disconnect(); bodyWait = null; }
        },{once:true});
      }
    }
    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1';
      (document.head || document.documentElement).append(meta);
    }
    if (document.body) document.querySelectorAll('video,audio').forEach(el => el.pause());
    panel().show(false, result);
    return;
  }
  if (pin || ui) panel().show(pin);
  if (result.action === 'redirect') redirect(result, ticket);
}

// 仅在注入早于根节点时等待一次，不观察页面内容。
function onRoot(fn) {
  if (document.documentElement) return fn();
  waiting?.disconnect();
  waiting = new MutationObserver(() => {
    if (!document.documentElement) return;
    waiting.disconnect();
    waiting = null;
    fn();
  });
  waiting.observe(document,{childList:true});
}
function route() {
  if (lastURL !== location.href) apply();
}
function start() {
  load();
  const site = /(^|\.)bilibili\.com\.?$/.test(location.hostname);
  if (site || config.button === 'all' || config.rules.some(r => r.enabled) || ui) apply();
}
GM_registerMenuCommand('FocusWeb · 设置', () => onRoot(() => panel().open()));
window.addEventListener('urlchange', route);
window.addEventListener('popstate', route);
window.addEventListener('hashchange', route);
window.navigation?.addEventListener('currententrychange', route);
window.addEventListener('pagehide', () => {
  ++epoch;
  waiting?.disconnect();
  waiting = null;
  bodyWait?.disconnect();
  bodyWait = null;
});
window.addEventListener('pageshow', e => { if (e.persisted) start(); });
start();
