function formatPercent(value, total) {
    return new Intl.NumberFormat('pt-BR', {style:'percent'}).format(total ? value / total : 0);
}
function renderGauge(value, total, label, color) {
    const fraction = total ? Math.min(100, 100 * value / total) : 0;
    return '<div class="ringG" style="--fill:' + fraction + '%;--ink:' + color + '"><strong>' + formatPercent(value, total) + '</strong><small>' + label + '</small></div>';
}
