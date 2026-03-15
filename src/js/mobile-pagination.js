document.addEventListener('DOMContentLoaded', function () {
  function initMobilePagination(trackSelector, cardSelector, paginationSelector) {
    var track = document.querySelector(trackSelector);
    var pagination = document.querySelector(paginationSelector);

    if (!track || !pagination) return;

    var dots = [];

    function getCards() {
      return Array.prototype.slice.call(track.querySelectorAll(cardSelector));
    }

    function buildDots() {
      var cards = getCards();

      pagination.innerHTML = '';
      dots = [];

      if (!cards.length) return;

      cards.forEach(function (_, index) {
        var dot = document.createElement('span');
        dot.className = 'pagination-dot';

        if (index === 0) {
          dot.classList.add('pagination-dot--active');
        }

        pagination.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateActiveDot() {
      if (window.innerWidth >= 768) return;

      var cards = getCards();
      if (!cards.length || !dots.length) return;

      var trackRect = track.getBoundingClientRect();
      var trackLeft = trackRect.left;

      var activeIndex = 0;
      var minDistance = Infinity;

      cards.forEach(function (card, index) {
        var cardRect = card.getBoundingClientRect();
        var distance = Math.abs(cardRect.left - trackLeft);

        if (distance < minDistance) {
          minDistance = distance;
          activeIndex = index;
        }
      });

      dots.forEach(function (dot) {
        dot.classList.remove('pagination-dot--active');
      });

      if (dots[activeIndex]) {
        dots[activeIndex].classList.add('pagination-dot--active');
      }
    }

    function init() {
      buildDots();
      updateActiveDot();
    }

    track.addEventListener(
      'scroll',
      function () {
        updateActiveDot();
      },
      { passive: true }
    );

    window.addEventListener('resize', function () {
      init();
    });

    init();
  }

  initMobilePagination('#brandsGrid', '.brand-card', '#brandsPagination');
  initMobilePagination('#servicesGrid', '.service-card', '#servicesPagination');
  initMobilePagination('.prices__body', '.price-card', '#pricesPagination');
});