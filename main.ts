// Fastest top-10 word frequency: count, sort by count desc then word asc.
// Grading reads /input/<id>.in and writes /output/<id>.out; stdin/stdout
// are only a local-preview fallback.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'fs';

let text: string;
let outPath: string | null = null;
const inputs = existsSync('/input')
  ? readdirSync('/input').filter((n) => n.endsWith('.in')).sort()
  : [];
if (inputs.length) {
  text = readFileSync('/input/' + inputs[0], 'utf8');
  outPath = '/output/' + inputs[0].slice(0, -3) + '.out';
} else {
  try {
    text = readFileSync(0, 'utf8');
  } catch {
    text = '';
  }
}

// Words are lowercase a-z separated by whitespace per the brief, so a
// plain whitespace split is exact; empty tokens come from edge spacing.
const counts = new Map<string, number>();
for (const word of text.split(/\s+/)) {
  if (word) counts.set(word, (counts.get(word) || 0) + 1);
}
const ranked = [...counts].sort(
  (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
);
const result = ranked.slice(0, 10).map(([word, n]) => word + ' ' + n).join('\n');
if (outPath) {
  mkdirSync('/output', { recursive: true });
  writeFileSync(outPath, result + '\n');
} else {
  console.log(result);
}
