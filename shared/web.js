function buildProductionWeb(svg) {
    for (let i = 0; i < 52; i++) {
        const strand = document.createElementNS(svg.namespaceURI, 'g');
        const line = document.createElementNS(svg.namespaceURI, 'path');
        function curve(scale, offset) {
            const y = value => 400 + (value - 400) * scale + offset;
            return `M-20 ${y(310+i*5)} C260 ${y(230+i*10)} 300 ${y(680-i*4)} 720 ${y(470)} S1120 ${y(210+i*10)} 1460 ${y(450-i*4)}`;
        }
        strand.style.setProperty('--phase', (-i * .08) + 's');
        strand.style.setProperty('--low', 'path("' + curve(.87,-30) + '")');
        strand.style.setProperty('--high', 'path("' + curve(1.23,41) + '")');
        line.setAttribute('d', curve(1,0));
        line.setAttribute('opacity', .18 + i * .008);
        strand.append(line);
        if (i % 9 === 2) {
            const spark = line.cloneNode();
            spark.classList.add('spark');
            spark.style.setProperty('--travel-time', (10 + i * .12) + 's');
            spark.style.setProperty('--travel-delay', (-i * .55) + 's');
            strand.append(spark);
        }
        svg.append(strand);
    }
}
buildProductionWeb($('#waves'));

