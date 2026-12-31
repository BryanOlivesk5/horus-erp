function tick() {
    const now = new Date();
    $('#time').textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    $('#date').textContent = now.toLocaleDateString(document.documentElement.lang, { day: 'numeric', month: 'long', year: 'numeric' });
}
tick();
setInterval(tick, 1000);
