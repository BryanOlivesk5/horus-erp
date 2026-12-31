// Respeita o sistema até o visitante optar por ativar o movimento.
const horusReduced = matchMedia('(prefers-reduced-motion: reduce)');
function horusReduceMotion() {
    return horusReduced.matches && localStorage.getItem('horus.motion') !== 'on';
}
if (horusReduced.matches) {
    const enabled = !horusReduceMotion();
    if (enabled) {
        for (const sheet of document.styleSheets) {
            if (!sheet.href || new URL(sheet.href).origin !== location.origin) continue;
            for (const rule of sheet.cssRules) {
                if (!(rule instanceof CSSMediaRule)) continue;
                const condition = rule.conditionText.replace(/\s/g, '');
                if (condition === '(prefers-reduced-motion:reduce)') rule.media.mediaText = 'not all';
                if (condition === '(prefers-reduced-motion:no-preference)') rule.media.mediaText = 'all';
            }
        }
    }
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'motionChoice';
    toggle.textContent = enabled ? 'Reduzir movimento' : 'Ativar animações';
    toggle.onclick = () => {
        if (enabled) localStorage.removeItem('horus.motion');
        else localStorage.setItem('horus.motion', 'on');
        location.reload();
    };
    document.getElementById('hint56').after(toggle);
}
