document.addEventListener('DOMContentLoaded', () => {
  /* 1. Бургер-меню (Планшет и Телефон) */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuLinks = document.querySelectorAll('.mobile-menu__link');

  function openMenu() {
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  burgerBtn.addEventListener('click', openMenu);
  closeMenuBtn.addEventListener('click', closeMenu);
  menuOverlay.addEventListener('click', closeMenu);
  menuLinks.forEach(link => link.addEventListener('click', closeMenu));

  /* 2. Форма заявки */
  const modal = document.getElementById('callbackModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalTriggers = document.querySelectorAll('[data-modal-open]');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const callbackForm = document.getElementById('callbackForm');
  const modalSuccess = document.getElementById('modalSuccess');

  function openModal(projectName) {
    closeMenu();
    callbackForm.hidden = false;
    modalSuccess.hidden = true;
    callbackForm.reset();

    if (projectName) {
      modalSubtitle.textContent = `Вы интересуетесь: «${projectName}». Оставьте контакты, и мы пришлём подробную смету.`;
    } else {
      modalSubtitle.textContent = 'Мы перезвоним вам в течение 15 минут и ответим на все вопросы.';
    }

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const project = btn.getAttribute('data-project');
      openModal(project);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });

  callbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    callbackForm.hidden = true;
    modalSuccess.hidden = false;
    setTimeout(closeModal, 2500);
  });
});
