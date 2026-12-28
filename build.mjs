import { readFileSync, writeFileSync } from 'node:fs';
const read = name => readFileSync(new URL('./src/' + name, import.meta.url), 'utf8').replaceAll('\r\n', '\n').trimEnd();
const body = ['suffix-data.mjs','site.mjs','rules.mjs','bili.mjs','panel.js','main.js']
  .map(name => read(name).replace(/^import .*;\n/gm,'').replace(/^export /gm, '')).join('\n\n');
const script = read('header.txt') + "\n\n(() => {\n'use strict';\n\n" + body + '\n})();\n';
const target = new URL('./FocusWeb.user.js', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(target,'utf8').replaceAll('\r\n','\n') !== script) throw Error('请重新执行 node build.mjs');
} else writeFileSync(target, script);
