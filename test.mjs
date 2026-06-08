import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

const t=C.generate({title:'T',description:'D',url:'https://x.com',image:'https://x.com/i.png'});ok('og', t.includes('og:title')); ok('twitter', t.includes('twitter:card')); ok('ld', t.includes('application/ld+json'));

if (fails) { console.error('niche/seo-meta-generator: ' + fails + ' failed'); process.exit(1); }
else console.log('niche/seo-meta-generator: ok');
