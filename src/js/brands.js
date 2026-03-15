var brandsGrid = document.getElementById('brandsGrid');
var brandsToggleBtn = document.getElementById('toggleBtn');
var brandsToggleText = brandsToggleBtn
  ? brandsToggleBtn.querySelector('.brands__toggle-text')
  : null;

if (brandsGrid && brandsToggleBtn && brandsToggleText) {
  brandsToggleBtn.addEventListener('click', function () {
    var isExpanded = brandsToggleBtn.getAttribute('aria-expanded') === 'true';

    brandsToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    brandsGrid.classList.toggle('brands__grid--expanded');
    brandsToggleText.textContent = isExpanded ? 'Показать все' : 'Скрыть';
  });
}
