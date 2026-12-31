function exportDashboard() {
    const rows = filteredMachines();
    if (!rows.length)
        return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([machinePdf(rows)], { type: 'application/pdf' }));
    a.download = 'Horus-maquinas-' + new Date().toLocaleDateString('sv-SE') + '.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function machinePdf(rows) {
    const objects = ['', '<< /Type /Catalog /Pages 2 0 R >>', '', ...['Helvetica', 'Helvetica-Bold'].map(f => '<< /Type /Font /Subtype /Type1 /BaseFont /' + f + ' /Encoding /WinAnsiEncoding >>')];
    const pages = [], stamp = new Date().toLocaleString('pt-BR');
    const navy = '0.06 0.15 0.26', blue = '0.08 0.34 0.72', white = '1 1 1';
    const safe = v => String(v ?? '-').normalize('NFC').replace(/[^ -~À-ÿ·]/g, ' ').replace(/[()\\]/g, c => '\\' + c);
    const cut = (v, n) => v.length > n ? v.slice(0, n - 3) + '...' : v;
    const sum = k => rows.reduce((s, m) => s + (m[k] || 0), 0);
    for (let start = 0; start < rows.length; start += 10) {
        let stream = '';
        function rect(x, y, w, h, c) { stream += c + ' rg ' + x + ' ' + y + ' ' + w + ' ' + h + ' re f\n'; }
        function label(x, y, v, size = 10, bold = false, c = navy) {
            stream += c + ' rg BT /F' + (bold ? 2 : 1) + ' ' + size + ' Tf ' + x + ' ' + y + ' Td (' + safe(v) + ') Tj ET\n';
        }
        rect(0, 750, 595, 92, navy);
        label(32, 810, 'HÓRUS    /    PRODUÇÃO INDUSTRIAL', 10, true, white);
        label(32, 774, 'Relatório de máquinas', 23, true, white);
        label(437, 778, stamp, 10, false, white);
        label(32, 720, rows.length + (rows.length === 1 ? ' máquina' : ' máquinas') + '     |     ' + sum('good') + ' peças boas     |     Meta de ' + sum('target') + '     |     ' + sum('bad') + ' refugos', 12, true, blue);
        const cols = [36, 175, 326, 425, 515];
        rect(28, 674, 539, 28, blue);
        ['Máquina / Setor', 'Ordem / Operador', 'Estado', 'Boas / Meta', 'Refugo'].forEach((t, i) => label(cols[i], 684, t, 10, true, white));
        rows.slice(start, start + 10).forEach((m, i) => {
            const y = 652 - i * 59;
            if (i % 2 === 0)
                rect(28, y - 34, 539, 59, '0.94 0.96 0.99');
            label(36, y, cut(m.name, 19), 10, true);
            label(36, y - 14, cut(m.area, 20), 9);
            label(36, y - 26, m.src === 'sim' ? 'Simulação' : 'Terminal', 8, false, blue);
            label(175, y, m.of ? 'OF ' + cut(String(m.of), 16) : 'Sem ordem', 10, true);
            label(175, y - 14, cut(m.part || '-', 23), 9);
            label(175, y - 26, cut(m.person, 23), 9);
            label(326, y, m.status, 10, true, m.status === 'Parada' ? '0.65 0.26 0.04' : navy);
            label(326, y - 15, cut(m.status === 'Parada' ? m.reason || '' : '', 18), 8);
            label(425, y, m.target ? m.good + ' / ' + m.target : '-', 9, true);
            label(515, y, m.bad ?? '-', 10, true);
            if (m.target) {
                rect(425, y - 16, 68, 5, '0.8 0.85 0.92');
                rect(425, y - 16, 68 * Math.min(1, m.good / m.target), 5, blue);
            }
        });
        label(32, 42, 'Lotes atuais das máquinas selecionadas', 9);
        label(475, 42, 'Página ' + (pages.length + 1) + ' de ' + Math.ceil(rows.length / 10), 9, true);
        const id = objects.length;
        pages.push(id + ' 0 R');
        objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (id + 1) + ' 0 R >>', '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
    }
    objects[2] = '<< /Type /Pages /Kids [' + pages.join(' ') + '] /Count ' + pages.length + ' >>';
    let pdf = '%PDF-1.4\n', xref = 'xref\n0 ' + objects.length + '\n0000000000 65535 f \n';
    for (let i = 1; i < objects.length; i++) {
        xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
        pdf += i + ' 0 obj\n' + objects[i] + '\nendobj\n';
    }
    pdf += xref + 'trailer\n<< /Size ' + objects.length + ' /Root 1 0 R >>\nstartxref\n' + pdf.length + '\n%%EOF';
    return Uint8Array.from(pdf, c => c.charCodeAt(0));
}
