import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { Workspace, LocalFilesystem } from '@mastra/core/workspace';
const ws = new Workspace({ filesystem: new LocalFilesystem({ basePath: mkdtempSync(join(tmpdir(), 'ws-')) }), bm25: true }); await ws.init();
const w={Hindi:['घर','हिन्दी','नमस्ते','दुनिया','पानी','भारत','किताब','समय','भाषा','मुझे'],Bengali:['বাংলা','ঘর','পানি','ভাষা','আমি','বই','সময়','মানুষ','ভালো','দেশ'],Thai:['ไทย','น้ำ','ภาษา','บ้าน','คน','ที่','รัก','กิน','ไป','หนังสือ'],Arabic:['مُحَمَّد','كِتَاب','مَدْرَسَة','محمد','كتاب']};
for (const [l,a] of Object.entries(w)) { const r=[]; for (const x of a) { await ws.index(l+x, x); } for (const x of a) { const ids=(await ws.search(x)).map(r=>r.id); r.push(x+(ids.includes(l+x)?' found':' NOT FOUND')); } console.log(l, r.filter(s=>s.includes('NOT')).length,'of',a.length,'not found:', r.join(' | ')); }
