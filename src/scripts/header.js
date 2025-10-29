export function initHeader() {
  // пример: подсветить активный пункт меню
  const links = document.querySelectorAll('.header__link');
  const path = location.pathname;
  links.forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('header__link--active');
  });
}
