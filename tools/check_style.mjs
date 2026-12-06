import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src', 'tests', 'tools'];
const SKIP = ['vendor'];
const EXT = ['.js', '.mjs', '.cjs', '.css'];
const MAX_LINE = 100;
const FILLER = /[-=*_#~]{3,}|→|←|—|⇒|->|=>>/;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.includes(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (EXT.some((e) => name.endsWith(e))) files.push(path);
  }
  return files;
}

const problems = [];

for (const file of ROOTS.flatMap((r) => walk(r))) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const at = `${file}:${i + 1}`;
    const text = line.trim();
    const isComment = text.startsWith('//') || text.startsWith('/*');
    const isMarkup = text.includes('<') || text.includes('${');
    if (line.length > MAX_LINE && !(file.startsWith('tools') && isMarkup)) {
      problems.push(`${at} línea de más de ${MAX_LINE} caracteres`);
    }
    if (isComment && FILLER.test(text)) {
      problems.push(`${at} comentario con símbolos de relleno`);
    }
    if (file.endsWith('.css') && /\{.*:.*;.*\}/.test(text)) {
      problems.push(`${at} regla CSS en una sola línea`);
    }
    if (!isComment && /;\s+\S/.test(text) && !/^for\s*\(/.test(text)) {
      if (!/['"`].*;.*['"`]/.test(text)) {
        problems.push(`${at} varias instrucciones en una línea`);
      }
    }
  });
}

if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problemas`);
  process.exit(1);
}
console.log('Estilo correcto');
