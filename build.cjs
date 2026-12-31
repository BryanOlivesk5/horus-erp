const fs = require('node:fs');
const crypto = require('node:crypto');
// Preserve the deployed frontend without copying private sources to the portfolio.
const manifest = require('./static-assets.json');
const origin = 'https://horus-erp-bo.onrender.com/';
const tag = '<script src="horus-web.js?v=3"></script>';
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const sectorChanges = [
    ["let area = '', lastEvent", "let area = null, lastEvent"],
    ["        area = '';\n        lastEvent", "        area = null;\n        lastEvent"],
    ["if (!names.includes(area))\n            area = '';",
     "if (names.length && area !== '' && !names.includes(area))\n            area = names.find(name => /^(usinagem|machining)$/i.test(name.trim())) || names[0];"]
];
function setSectorDefault(text, restore = false) {
    for (const [before, after] of sectorChanges)
        text = restore ? text.replace(after, before) : text.replace(before, after);
    return text;
}
async function copyAsset([name, expected]) {
    if (name === 'floor.css') {
        fs.copyFileSync(name, 'dist/' + name);
        return;
    }
    const response = await fetch(origin + name, {signal: AbortSignal.timeout(30000)});
    if (!response.ok) throw Error(name + ': ' + response.status);
    let bytes = Buffer.from(await response.arrayBuffer());
    if (name === 'index.html') bytes = Buffer.from(bytes.toString().replace(tag, '').replace(tag.replace('v=3','v=2'), ''));
    if (name === 'studio.js') bytes = Buffer.from(setSectorDefault(bytes.toString(), true));
    if (hash(bytes) !== expected) throw Error('Unexpected asset: ' + name);
    if (name === 'index.html') {
        const html = bytes.toString().replace('<script src="turno.js"></script>', '$&' + tag);
        if (!html.includes(tag)) throw Error('Missing animation script');
        bytes = Buffer.from(html);
    }
    if (name === 'studio.js') {
        const studio = setSectorDefault(bytes.toString());
        if (!studio.includes('names.find(name')) throw Error('Sector selection missing');
        bytes = Buffer.from(studio);
    }
    fs.writeFileSync('dist/' + name,bytes);
}
async function build() {
    fs.mkdirSync('dist', {recursive:true});
    await Promise.all(Object.entries(manifest).map(copyAsset));
    fs.copyFileSync('shared/web.js','dist/horus-web.js');
}
build().catch(error => { console.error(error); process.exitCode = 1; });
