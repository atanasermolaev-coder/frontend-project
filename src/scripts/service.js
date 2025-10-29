export function initServicePage() {
  // пример: обработчик кнопки "Get a quote"
  const btn = document.querySelector('.service__cta-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    alert('Tell us about your project!');
  });
}
