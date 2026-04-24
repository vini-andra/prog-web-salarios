const salarios = [];

const form = document.getElementById('salary-form');
const input = document.getElementById('salary-input');
const resultado = document.getElementById('resultado');
const maiorSalarioSpan = document.getElementById('maior-salario');
const listaSalarios = document.getElementById('lista-salarios');

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizar() {
  if (salarios.length === 0) {
    resultado.classList.add('hidden');
    return;
  }

  resultado.classList.remove('hidden');

  // Maior salário
  const maior = Math.max(...salarios);
  maiorSalarioSpan.textContent = formatarMoeda(maior);

  // Lista de salários
  listaSalarios.innerHTML = '';
  for (let i = 0; i < salarios.length; i++) {
    const li = document.createElement('li');
    li.textContent = formatarMoeda(salarios[i]);
    listaSalarios.appendChild(li);
  }
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const valor = parseFloat(input.value);
  if (isNaN(valor) || valor <= 0) return;

  salarios.push(valor);
  input.value = '';
  input.focus();
  atualizar();
});
