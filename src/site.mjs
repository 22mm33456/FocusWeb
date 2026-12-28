import { suffixData } from './suffix-data.mjs';

// 输入是浏览器已经标准化的 hostname。未知、字面 IP、后缀本身都不向上扩展。
export function siteFor(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  const exact = {scope:'host',from:host};
  const labels = host.split('.');
  if (labels.length < 2 || !labels.every(x => /^[a-z0-9-]+$/.test(x))) return exact;
  const tld = labels.pop();
  const offset = suffixData.indexOf('\n' + tld + ' ');
  if (offset < 0) return exact;
  const group = suffixData.slice(offset, suffixData.indexOf('|',offset));
  const has = token => group.includes(' ' + token + ' ');
  let depth = has('@') ? 0 : -1;
  for (let n = 0; n <= labels.length; n++) {
    const tail = n ? labels.slice(-n).join('.') : '@';
    if (has('!' + tail)) { depth = n - 1; break; }
    if (has(tail)) depth = Math.max(depth,n);
    if (n < labels.length && has('*' + tail)) depth = n + 1;
  }
  if (depth < 0 || depth >= labels.length) return exact;
  return {scope:'domain',from:labels.slice(-depth-1).join('.') + '.' + tld};
}
