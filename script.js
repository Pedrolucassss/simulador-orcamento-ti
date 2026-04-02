const checboxesServico = document.querySelectorAll('.checkbox-servico');
const botaoCalcular = document.getElementById('botao-calcular');
const valorTotalElemento = document.getElementById('valor-total');

const atualizarTotal = () => {
    let total = 0;

    checboxesServico.forEach((checbox) => {
        if (checbox.checked) {
            total += parseFloat(checbox.value) || 0;
        }
    });

    valorTotalElemento.textContent = total.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
};

botaoCalcular.addEventListener('click', atualizarTotal);
