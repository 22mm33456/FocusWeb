import { siteFor } from './site.mjs';

export const defaults = () => ({
  version: 2, paused: false, button: 'all',
  home: false, related: false, rules: []
});

export const scopes = {
  host: '仅此域名', domain: '域名及所有子域', page: '具体页面', prefix: '路径前缀'
};

function check(condition, message) {
  if (!condition) throw Error(message);
}

function shape(obj, fields) {
  check(obj && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).length === fields.length && fields.every(k => Object.hasOwn(obj, k)),
    '配置字段缺失或多余，请对照导出格式。');
}

function address(value, hostOnly = false) {
  check(typeof value === 'string' && value.trim() && value.length <= 2048, '请填写地址，最多 2048 字符。');
  const input = value.trim();
  check(!/[\s\\\u0000-\u001f\u007f]/.test(input), '地址不能含空白、控制字符或反斜杠。');
  if (hostOnly) check(!/[\/?#@:%]/.test(input) || /^\[[a-f0-9:.]+\]$/i.test(input), '请只填域名，不含协议、端口或路径。');
  const full = hostOnly ? 'https://' + input : input;
  check(/^https?:\/\/[^/?#]+/i.test(full) && !/^https?:\/\/[^/?#]*@/i.test(full),
    '请输入完整的 http:// 或 https:// 地址，不含账号密码。');
  let url;
  try { url = new URL(full); } catch { throw Error('地址或端口不合法。'); }
  url.hostname = url.hostname.replace(/\.$/, '');
  check(url.hostname.length <= 253 && (url.hostname.startsWith('[') ||
    url.hostname.split('.').every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part))),
    '域名不合法，请勿使用通配符。');
  check(url.href.length <= 2048, '编码后的地址过长。');
  return url;
}

function normalizeRule(rule) {
  const timed = rule != null && Object.hasOwn(rule,'until');
  shape(rule, ['action','scope','from','to','enabled', ...(timed ? ['until'] : [])]);
  const {action, scope, from, to, enabled} = rule;
  check(['quick','block','redirect'].includes(action) && Object.hasOwn(scopes, scope) &&
    typeof scope === 'string' && typeof enabled === 'boolean', '规则类型或开关有误。');
  const isHost = scope === 'host' || scope === 'domain';
  const src = address(from, isHost);
  if (scope === 'prefix') check(!/[?#]/.test(src.href), '路径前缀不能含参数或锚点。');
  const result = {action, scope, from: isHost ? src.hostname : src.href, to: '', enabled};
  if (action === 'quick') {
    const site = siteFor(src.hostname);
    check(scope === 'host' || (scope === 'domain' && site.scope === scope && site.from === result.from),
      '快捷屏蔽范围不是可识别的独立站点。');
  }
  if (timed) {
    check(action !== 'redirect' && enabled && Number.isSafeInteger(rule.until) && rule.until > 0,
      '临时授权无效。');
    result.until = rule.until;
  }
  if (action === 'redirect') {
    const target = address(to);
    result.to = target.href;
    check(!matches(result, target), '目标也命中来源，会造成同址或循环跳转。');
  } else check(to === '', '屏蔽规则不应有目标。');
  return result;
}

const sources = new WeakMap();
export function matches(rule, url) {
  const host = url.hostname.replace(/\.$/, '');
  if (rule.scope === 'host') return host === rule.from;
  if (rule.scope === 'domain') return host === rule.from || host.endsWith('.' + rule.from);
  if (!sources.has(rule)) sources.set(rule, new URL(rule.from));
  const src = sources.get(rule);
  if (src.hostname !== host || src.port !== url.port || src.protocol !== url.protocol) return false;
  const path = src.pathname;
  if (rule.scope === 'prefix') {
    return url.pathname === path || url.pathname.startsWith(path.endsWith('/') ? path : path + '/');
  }
  return url.pathname === path && (!src.search || src.search === url.search) &&
    (!src.hash || src.hash === url.hash);
}

export function validate(config) {
  shape(config, Object.keys(defaults()));
  check(config.version === 2, '不支持此配置版本。');
  check(['paused','home','related'].every(k => typeof config[k] === 'boolean') &&
    ['bili','all','none'].includes(config.button), '开关或浮钮范围不合法。');
  check(Array.isArray(config.rules) && config.rules.length <= 300, '规则应为数组，最多 300 条。');
  const seen = new Set();
  const rules = config.rules.map((item, i) => {
    try {
      const rule = normalizeRule(item);
      const key = JSON.stringify([rule.action, rule.scope, rule.from]);
      check(!seen.has(key), '同类来源已存在，请编辑原规则。');
      seen.add(key);
      return rule;
    } catch (e) { throw Error('第 ' + (i + 1) + ' 条 · ' + e.message); }
  });
  // 每个固定目标最多有一条后继。即使当前有屏蔽覆盖，也不能留下潜在的活动环。
  const jumps = rules.filter(r => r.enabled && r.action === 'redirect');
  const done = new Set();
  for (const first of jumps) {
    let rule = first;
    const chain = new Set();
    while (rule && !done.has(rule)) {
      check(!chain.has(rule), '启用的重定向形成循环，请修改目标或停用冲突规则。');
      chain.add(rule);
      const dest = new URL(rule.to);
      rule = jumps.find(r => matches(r, dest));
    }
    for (const visited of chain) done.add(visited);
  }
  return {...config, rules};
}

export function parseConfig(json, local = false, onUpgrade) {
  check(typeof json === 'string' && json.length <= 2000000, '配置文本过长。');
  let obj;
  try { obj = JSON.parse(json); } catch { throw Error('JSON 格式错误，请检查括号和引号。'); }
  // 一次性升级本地配置。旧手机开关不转换为任何屏蔽规则。
  const upgrading = local && obj?.version === 1 && typeof obj.mobileBlock === 'boolean';
  if (upgrading) {
    delete obj.mobileBlock;
    obj.version = 2;
    if (obj.button === 'bili') obj.button = 'all';
  }
  const config = validate(obj);
  check(local || !config.rules.some(r => r.until), '不能导入临时授权，请使用导出的备份。');
  if (upgrading) onUpgrade?.(config);
  return config;
}

export function permanent(rule) {
  const {until, ...rest} = rule;
  return rest;
}

export function quickBlock(config, site) {
  const list = [...config.rules];
  const index = list.findIndex(r => r.action === 'quick' && r.from === site.from && r.scope === site.scope);
  list[index < 0 ? list.length : index] = {...site, action:'quick', enabled:true, to:''};
  return {...config, paused:false, rules:list};
}

export const durations = [5,15,30,60];
export function reconnect(config, rule, minutes, now = Date.now()) {
  check(durations.includes(minutes) && rule.enabled && rule.action !== 'redirect' &&
    config.rules.includes(rule) && !(rule.until > now), '请选择时长或重新检查当前限制。');
  return {...config, rules:config.rules.map(r => r === rule ? {...r,until:now + minutes*60000} : r)};
}

export function decide(config, url, now = Date.now()) {
  if (config.paused || !['http:', 'https:'].includes(url.protocol)) return {action: 'pass'};
  const site = url.hostname.replace(/\.$/, '');
  const bili = site === 'bilibili.com' || site.endsWith('.bilibili.com');
  let jump, deadline;
  for (const rule of config.rules) {
    if (!rule.enabled || !matches(rule, url)) continue;
    if (rule.action === 'redirect') jump ||= rule;
    else if (rule.until > now) deadline = Math.min(deadline ?? Infinity,rule.until);
    else return {action:'block',restriction:rule};
  }
  return {...(jump || {action: bili ? 'bili' : 'pass'}), deadline};
}
