// 可选维护步骤。传入从 publicsuffix.org 下载的 UTF-8 数据文件，常规构建不需要联网。
import { readFileSync, writeFileSync } from 'node:fs';
import { domainToASCII } from 'node:url';
const raw = readFileSync(process.argv[2], 'utf8');
const version = raw.match(/^\/\/ VERSION: ([\w-]+)/m)?.[1];
const groups = new Map();
if (!version || !raw.includes('// ===END PRIVATE DOMAINS===')) throw Error('后缀表不完整');
for (const line of raw.split(/\r?\n/)) {
  if (!line.trim() || line.startsWith('//')) continue;
  const [, flag, name] = line.trim().match(/^(!|\*\.)?(.+)$/);
  const labels = domainToASCII(name).split('.');
  const tld = labels.pop();
  if (!tld || ![tld,...labels].every(x=>/^[a-z0-9-]+$/.test(x))) throw Error(line);
  if (!groups.has(tld)) groups.set(tld,[]);
  groups.get(tld).push((flag === '*.' ? '*' : flag || '') + (labels.join('.') || '@'));
}
// 按顶级域分桶，@ 代表顶级域自身。只在需要时读取一行，不创建全表对象。
const rows = [...groups.keys()].sort().map(key => key + ' ' + groups.get(key).sort().join(' ') + ' |');
const source = '// Generated from https://publicsuffix.org/list/public_suffix_list.dat (' + version + ')\n' +
  '// Mozilla Public License 2.0 https://mozilla.org/MPL/2.0/ — data only. See suffixes.mjs.\n' +
  'export const suffixData = ' + String.fromCharCode(96) + '\n' + rows.join('\n') + '\n' + String.fromCharCode(96) + ';\n';
writeFileSync(new URL('./src/suffix-data.mjs', import.meta.url),source);
