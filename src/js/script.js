document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;
  var sidebar = document.getElementById('sidebar');
  var sidebarOverlay = document.querySelector('.sidebar-overlay');
  var menuOpenButtons = document.querySelectorAll('[data-menu-open]');
  var menuCloseButtons = document.querySelectorAll('[data-menu-close]');
  var modalOpenButtons = document.querySelectorAll('[data-modal-open]');
  var modalCloseButtons = document.querySelectorAll('[data-modal-close]');
  var heroMoreText = document.getElementById('heroMoreText');
  var heroToggleBtn = document.getElementById('heroToggleBtn');

  function syncBodyLock() {
    var hasOpenModal = Boolean(document.querySelector('.modal--open'));
    var isSidebarOpen = Boolean(sidebar && sidebar.classList.contains('sidebar--open') && window.innerWidth < 1440);

    body.classList.toggle('body--lock', hasOpenModal || isSidebarOpen);
  }

  function openSidebar() {
    if (!sidebar || !sidebarOverlay || window.innerWidth >= 1440) {
      return;
    }

    sidebar.classList.add('sidebar--open');
    sidebarOverlay.classList.add('sidebar-overlay--active');
    syncBodyLock();
  }

  function closeSidebar() {
    if (!sidebar || !sidebarOverlay) {
      return;
    }

    sidebar.classList.remove('sidebar--open');
    sidebarOverlay.classList.remove('sidebar-overlay--active');
    syncBodyLock();
  }

  function openModal(modalName) {
    var modal = document.querySelector('[data-modal="' + modalName + '"]');

    if (!modal) {
      return;
    }

    closeSidebar();
    modal.classList.add('modal--open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }

  function closeModal(modal) {
    if (!modal) {
      return;
    }

    modal.classList.remove('modal--open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
  }

  menuOpenButtons.forEach(function (button) {
    button.addEventListener('click', openSidebar);
  });

  menuCloseButtons.forEach(function (button) {
    button.addEventListener('click', closeSidebar);
  });

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }

  if (heroMoreText && heroToggleBtn) {
    var heroToggleText = heroToggleBtn.querySelector('.hero__toggle-text');

    heroToggleBtn.addEventListener('click', function () {
      var isExpanded = heroToggleBtn.getAttribute('aria-expanded') === 'true';

      heroToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      heroToggleBtn.classList.toggle('hero__toggle--active');
      heroMoreText.classList.toggle('hero__lorem--visible');

      if (heroToggleText) {
        heroToggleText.textContent = isExpanded ? 'Читать далее' : 'Скрыть';
      }
    });
  }

  modalOpenButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      openModal(button.getAttribute('data-modal-open'));
    });
  });

  modalCloseButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      closeModal(button.closest('.modal'));
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') {
      return;
    }

    closeSidebar();

    var openedModal = document.querySelector('.modal--open');

    if (openedModal) {
      closeModal(openedModal);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1440) {
      closeSidebar();
    } else {
      syncBodyLock();
    }
  });
});
