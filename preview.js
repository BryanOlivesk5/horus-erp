// Cenário fixo para explorar a apresentação sem acesso ao servidor.
function filteredMachines() {
    return [
        {name:'Torno 01', area:'Usinagem', src:'sim', of:101, part:'Eixo', person:'Equipe A', status:'Produção', good:72, target:100, bad:1},
        {name:'Serra 02', area:'Corte', src:'sim', of:102, part:'Barra', person:'Equipe B', status:'Parada', reason:'Troca de lâmina', good:48, target:100, bad:0}
    ];
}
for (const button of document.querySelectorAll('[data-profile]')) {
    button.onclick = () => {
        const operator = button.dataset.profile === 'operador';
        $('#profileTitle').textContent = operator ? 'Operador · Torno 01' : 'Gestor · Duas máquinas';
        $('#example').textContent = operator ? '72 peças aprovadas de 100 previstas.' : '120 peças aprovadas de 200 previstas.';
        $('#gauge').innerHTML = renderGauge(operator ? 72 : 120, operator ? 100 : 200, 'Meta', '#238ce8');
        $('#sample').showModal();
    };
}
$('#pdf').onclick = exportDashboard;
setTimeout(() => document.body.classList.remove('opening'), 2100);
