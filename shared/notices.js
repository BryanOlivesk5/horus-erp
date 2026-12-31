const mode = 'login';
const lang = pt => pt;
const bulletins = [
    ['Escolha um perfil para visualizar os indicadores de exemplo.'],
    ['Alterne o tema usando a engrenagem no topo da tela.'],
    ['O relatório em PDF usa dados fictícios e é gerado no navegador.']
];
function news() {
    clearTimeout(newsTimer);
    $('#noticeLabel').textContent = lang('COMUNICADOS', 'NOTICES');
    $('#dots').innerHTML = bulletins.map((_, i) => '<span class="' + (page === i ? 'on' : '') + '"></span>').join('');
    $('#news').textContent = lang(...bulletins[page]);
    $('#pauseNews').textContent = paused ? '▶' : 'Ⅱ';
    $('#pauseNews').setAttribute('aria-label', paused ? lang('Continuar', 'Resume') : lang('Pausar', 'Pause'));
    $('#prev').setAttribute('aria-label', lang('Anterior', 'Previous'));
    $('#next').setAttribute('aria-label', lang('Próximo', 'Next'));
    const bar = $('#newsTime');
    bar.getAnimations().forEach(anim => anim.cancel());
    if (!paused) {
        if (!horusReduceMotion())
            bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 9000, fill: 'forwards' });
        newsTimer = setTimeout(() => moveNews(1), 9000);
    }
}
function moveNews(step) {
    page = (page + step + bulletins.length) % bulletins.length;
    news();
    if (mode === 'login' && !horusReduceMotion())
        $('#news').animate([{
                opacity: 0, transform: 'translateX(' + (step * 24) + 'px)'
            }, { opacity: 1, transform: 'none' }], {
            duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)'
        });
}
let page = 0, paused = horusReduceMotion(), newsTimer;
$('#prev').onclick = () => moveNews(-1);
$('#next').onclick = () => moveNews(1);
$('#pauseNews').onclick = () => {
    paused = !paused;
    news();
    $('#newsTime').style.opacity = paused ? '0' : '1';
};
news();
