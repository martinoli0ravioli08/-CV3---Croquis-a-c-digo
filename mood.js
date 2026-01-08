const buttons = document.querySelectorAll('.tabs-footer button');
const tabs = document.querySelectorAll('.tab');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.dataset.tab;

    // Treu la classe active de totes les seccions
    tabs.forEach(tab => {
      tab.classList.remove('active');
    });

    // Posa la classe active només a la secció clicada
    document.getElementById(targetId).classList.add('active');

    // Marca el botó actiu
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});