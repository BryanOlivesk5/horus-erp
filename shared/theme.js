const $ = selector => document.querySelector(selector);
function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $('#gear').setAttribute('aria-pressed', String(theme === 'light'));
}
applyTheme(localStorage.getItem('horus.preview.theme') === 'light' ? 'light' : 'dark');
$('#gear').onclick = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('horus.preview.theme', next);
};
