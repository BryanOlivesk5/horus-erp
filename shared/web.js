(function animateHorusWeb(svg) {
    if (!svg) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const strands = [];
    svg.replaceChildren();
    const make = name => document.createElementNS(svg.namespaceURI, name);
    // Update SVG coordinates directly, including on browsers without CSS path interpolation.
    for (let i = 0; i < 52; i++) {
        const group = make('g'), line = make('path');
        group.style.setProperty('animation', 'none', 'important');
        line.style.setProperty('animation', 'none', 'important');
        line.setAttribute('opacity', (.25 + i * .009).toFixed(3));
        group.append(line);
        let spark;
        if (i % 9 === 2) {
            spark = make('path');
            spark.style.setProperty('animation', 'none', 'important');
            spark.style.setProperty('stroke-dasharray', '5 1800');
            spark.setAttribute('class', 'spark');
            spark.setAttribute('stroke-linecap', 'round');
            spark.setAttribute('stroke-width', '3');
            group.append(spark);
        }
        svg.append(group);
        strands.push({group, line, spark});
    }
    let last = -Infinity, frame = 0, elapsed = 0;
    function draw(t) {
        const light = document.documentElement.dataset.theme === 'light';
        const hue = 222 + 47 * Math.sin(t * .67);
        const sin = Math.sin;
        strands.forEach(({group, line, spark}, i) => {
            const phase = i * .078;
            const y = (base, shift) => Math.round(base + 57 * sin(t * .91 + phase + shift) + 23 * sin(t * .53 - phase + shift));
            const d = 'M-20 ' + y(310+i*5,0) + ' C260 ' + y(230+i*10,1.1)
                + ' 300 ' + y(680-i*4,2.3) + ' 720 ' + y(470,3.4)
                + ' S1120 ' + y(210+i*10,4.5) + ' 1460 ' + y(450-i*4,5.6);
            const color = Math.round(hue + 13 * sin(phase + t*.9));
            group.setAttribute('stroke', 'hsl(' + color + ',92%,' + (light ? 38 : 64) + '%)');
            line.setAttribute('d',d);
            if (spark) {
                spark.setAttribute('d',d);
                spark.setAttribute('stroke',light ? '#044bc1' : '#d7ffff');
                spark.setAttribute('stroke-dashoffset', -Math.round((t * (165+i) + i*87) % 1805));
            }
        });
    }
    function tickWeb(now) {
        if (now - last >= 32) {
            if (Number.isFinite(last)) elapsed += Math.min(100, now - last);
            last = now;
            draw(elapsed / 1000);
        }
        frame = requestAnimationFrame(tickWeb);
    }
    let override = false;
    try { override = localStorage.getItem('horus.motion') === 'on'; } catch {}
    function syncMotion() {
        cancelAnimationFrame(frame);
        last = -Infinity;
        const running = !reduced.matches || override;
        draw(elapsed / 1000);
        if (running && !document.hidden) frame = requestAnimationFrame(tickWeb);
        if (document.getElementById('motionChoice')) return;
        let button = document.getElementById('waveChoice');
        if (!button && reduced.matches) {
            button = document.createElement('button');
            button.id = 'waveChoice';
            button.type = 'button';
            button.style.cssText = 'font:inherit;font-size:13px;color:inherit;border:1px solid currentColor;border-radius:18px;background:transparent;padding:7px 12px;margin:auto';
            document.getElementById('hint56')?.after(button);
            button.onclick = () => {
                override = !override;
                try { localStorage.setItem('horus.motion',override ? 'on' : 'off'); } catch {}
                syncMotion();
            };
        }
        if (button) {
            button.hidden = !reduced.matches;
            button.textContent = running ? 'Pausar teia' : 'Animar teia';
        }
    }
    document.addEventListener('visibilitychange', syncMotion);
    reduced.addEventListener?.('change', syncMotion);
    syncMotion();
})(document.getElementById('waves'));
