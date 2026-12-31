const fs = require('node:fs');
const crypto = require('node:crypto');
// Preserve the deployed frontend without copying private sources to the portfolio.
const manifest = require('./static-assets.json');
const origin = 'https://horus-erp-bo.onrender.com/';
const tag = '<script src="horus-web.js?v=2"></script>';
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
async function copyAsset([name, expected]) {
    const response = await fetch(origin + name, {signal: AbortSignal.timeout(30000)});
    if (!response.ok) throw Error(name + ': ' + response.status);
    let bytes = Buffer.from(await response.arrayBuffer());
    if (name === 'index.html') bytes = Buffer.from(bytes.toString().replace(tag, ''));
    if (hash(bytes) !== expected) throw Error('Unexpected asset: ' + name);
    if (name === 'index.html') {
        const html = bytes.toString().replace('<script src="turno.js"></script>', '$&' + tag);
        if (!html.includes(tag)) throw Error('Missing animation script');
        bytes = Buffer.from(html);
    }
    fs.writeFileSync('dist/' + name,bytes);
}
async function build() {
    fs.mkdirSync('dist', {recursive:true});
    await Promise.all(Object.entries(manifest).map(copyAsset));
    fs.copyFileSync('shared/web.js','dist/horus-web.js');
}
build().catch(error => { console.error(error); process.exitCode = 1; });
