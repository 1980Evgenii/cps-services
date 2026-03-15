var servicesGrid = document.getElementById('servicesGrid');
var servicesToggleBtn = document.getElementById('servicesToggleBtn');
var servicesToggleText = servicesToggleBtn
  ? servicesToggleBtn.querySelector('.services__toggle-text')
  : null;

if (servicesGrid && servicesToggleBtn && servicesToggleText) {
  servicesToggleBtn.addEventListener('click', function () {
    var isExpanded = servicesToggleBtn.getAttribute('aria-expanded') === 'true';

    servicesToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    servicesGrid.classList.toggle('services__grid--expanded');
    servicesToggleText.textContent = isExpanded ? 'Показать все' : 'Скрыть';
  });
}
