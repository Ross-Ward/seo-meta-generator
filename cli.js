#!/usr/bin/env node
/* FOUNDRY-BUILT · SEO Meta — terminal surface. Zero deps.
     node cli.js --title "My Page" --description "..." --url https://x.com --image https://x.com/og.png */
const core = require("./core.js");
const a = process.argv.slice(2);
const get = k => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : ""; };
const o = { title: get("title"), description: get("description"), url: get("url"), image: get("image"), siteName: get("site"), twitter: get("twitter") };
console.log(core.generate(o));
console.error("\n" + core.analyze(o).map(([k, m]) => `[${k.toUpperCase()}] ${m}`).join("\n"));
