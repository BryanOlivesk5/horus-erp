const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html','utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
function run(file, context) {
    vm.runInContext(fs.readFileSync(file,'utf8'), context, {filename:file});
}
test('A prévia possui todos os arquivos locais e scripts válidos', () => {
    for (const [,path] of html.matchAll(/(?:src|href)="(?!https:)([^"]+)"/g))
        assert.ok(fs.existsSync(path), path);
    for (const file of scripts) new vm.Script(fs.readFileSync(file,'utf8'));
});
test('O PDF usa uma página por dez máquinas e referências válidas', () => {
    const ctx = vm.createContext({});
    run('manager/export.js',ctx);
    run('preview.js',Object.assign(ctx,{document:{querySelectorAll:()=>[]},$:()=>({}),setTimeout(){}}));
    const rows = ctx.filteredMachines();
    const pdf = Buffer.from(ctx.machinePdf(Array(6).fill(rows).flat())).toString('latin1');
    assert.ok(pdf.startsWith('%PDF-1.4'));
    assert.match(pdf,/\/Count 2\b/);
    const offset = Number(pdf.match(/startxref\s+(\d+)/)[1]);
    assert.equal(pdf.slice(offset,offset+4),'xref');
});
test('O indicador limita o preenchimento e trata metas zeradas', () => {
    const ctx = vm.createContext({});
    run('manager/gauge.js',ctx);
    assert.match(ctx.renderGauge(5,0,'Meta','blue'), /--fill:0%/);
    assert.match(ctx.renderGauge(120,100,'Meta','blue'), /--fill:100%/);
});
test('A teia monta as curvas e os pontos de luz', () => {
    const element = () => ({
        children:[], style:{setProperty(){}}, classList:{add(){}},
        setAttribute(){}, cloneNode:element, append(child){this.children.push(child);}
    });
    const svg = element();
    run('shared/web.js',vm.createContext({$:()=>svg,document:{createElementNS:element}}));
    assert.equal(svg.children.length,52);
    assert.equal(svg.children.filter(g=>g.children.length===2).length,6);
});
