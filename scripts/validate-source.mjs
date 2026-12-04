import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
let ts;
try { ts=require('typescript'); } catch { console.error('Instale dependências com npm install antes de executar este script.'); process.exit(1); }
const errors=[];
function walk(dir) {for(const x of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,x.name);if(x.isDirectory())walk(p);else if(/\.tsx?$/.test(p)){const file=ts.createSourceFile(p,fs.readFileSync(p,'utf8'),ts.ScriptTarget.Latest,true,p.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);for(const e of file.parseDiagnostics)errors.push(`${p}: ${ts.flattenDiagnosticMessageText(e.messageText,' ')}`);}}}
walk('src');for(const fn of ['vite.config.ts','vitest.config.ts','playwright.config.ts']){const file=ts.createSourceFile(fn,fs.readFileSync(fn,'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);for(const e of file.parseDiagnostics)errors.push(`${fn}: ${ts.flattenDiagnosticMessageText(e.messageText,' ')}`);}
for(const icon of ['icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'])if(!fs.existsSync(`public/icons/${icon}`))errors.push(`Falta ícone ${icon}`);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('OK: sintaxe TS/TSX e assets PWA presentes. Isto não substitui build/testes.');
