// Fastest top-10 word frequency: count, sort by count desc then word asc.
import { readFileSync } from 'fs';

let text;
try {
  text = readFileSync(0, 'utf8');
} catch {
  text = '';
}
const counts = new Map();
for (const word of text.split(/\s+/)) {
  if (word) counts.set(word, (counts.get(word) || 0) + 1);
}
const ranked = [...counts].sort(
  (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
);
console.log(ranked.slice(0, 10).map(([word, n]) => word + ' ' + n).join('\n'));
