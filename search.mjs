// npm i @mastra/core && node search.mjs
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Workspace, LocalFilesystem } from '@mastra/core/workspace';

const ws = new Workspace({
  filesystem: new LocalFilesystem({ basePath: mkdtempSync(join(tmpdir(), 'ws-')) }),
  bm25: true,
});
await ws.init();

// Each document holds one text. Searching for its word should find it.
const cases = [
  ['English', 'I like this language', 'language'],
  ['Russian', 'русский язык', 'язык'],
  ['Hindi', 'मुझे हिन्दी बोलना पसंद है', 'हिन्दी'],
  ['Bengali', 'আমি বাংলা ভাষায় কথা বলি', 'বাংলা'],
  ['Arabic', 'مُحَمَّد كتب', 'مُحَمَّد'],
  ['Thai', 'น้ำ', 'น้ำ'],
  // The cases below work today.
  ['Emoji', '⚠️Warning', 'warning'],
  ['Keycap', '10️⃣ steps', '10'],
  ['Accent', 'un cafe\u0301 noir', 'cafe'],
];
for (const [name, text] of cases) await ws.index(name, text);

for (const [name, text, word] of cases) {
  const ids = (await ws.search(word)).map(r => r.id);
  console.log(name.padEnd(9), word.padEnd(9), ids.includes(name) ? 'found' : 'NOT FOUND');
}
