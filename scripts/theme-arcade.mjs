import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../assets/commit-arcade.svg', import.meta.url);
const colors = new Map([
  ['#000000', '#0d1117'],
  ['#0e4429', '#283457'],
  ['#006d32', '#435c9b'],
  ['#26a641', '#7aa2f7'],
  ['#39d353', '#bb9af7'],
  ['#ffffff', '#7aa2f7'],
]);

const source = readFileSync(path, 'utf8');
const themed = source
  .replace(/<desc>[^<]*<\/desc>/, '<desc>Arcade Contribution Graph animated from public GitHub contributions.</desc>')
  .replace(/#[0-9a-f]{6}/gi, (color) => colors.get(color.toLowerCase()) ?? color)
  .replace(/[ \t]+$/gm, '');

writeFileSync(path, themed);
