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

test('A teia move curvas, varia as cores e inicia sem botão mesmo com movimento reduzido', () => {
    const element = () => ({
        children:[], style:{setProperty(){}}, attrs:{},
        setAttribute(key,value){this.attrs[key]=value;},
        replaceChildren(){this.children=[];}, append(child){this.children.push(child);}
    });
    const svg = element(), reduced = {matches:true, addEventListener(name,fn){this.change=fn;}};
    let next, button, visibility;
    const document = {
        documentElement:{dataset:{theme:'dark'}}, addEventListener(name,fn){if(name==='visibilitychange') visibility=fn;},
        getElementById(id) {
            if (id==='waves') return svg;
            if (id==='hint56') return {after(b){button=b;}};
            if (id==='waveChoice') return button;
        },
        createElementNS:element, createElement:element
    };
    run('shared/web.js',vm.createContext({document,matchMedia:()=>reduced,
        requestAnimationFrame(fn){next=fn;return 1;},cancelAnimationFrame(){next=null;}}));
    assert.equal(svg.children.length,52);
    assert.equal(svg.children.filter(g=>g.children.length===2).length,6);
    const group=svg.children[2], [strand,spark]=group.children;
    const original=[strand.attrs.d,group.attrs.stroke,spark.attrs['stroke-dashoffset']];
    for (let i=0;i<60;i++) next(i*34);
    [strand.attrs.d,group.attrs.stroke,spark.attrs['stroke-dashoffset']].forEach((v,i)=>assert.notEqual(v,original[i]));
    assert.equal(button,undefined);
    document.hidden=true;
    visibility();
    assert.equal(next,null);
    document.hidden=false;
    visibility();
    assert.equal(typeof next,'function');
});
