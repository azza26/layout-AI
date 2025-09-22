const toggleButton = document.querySelector('.theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
  if (body.dataset.theme === 'light') {
    body.dataset.theme = 'dark';
    toggleButton.textContent = '☀️ Mode Clair';
  } else {
    body.dataset.theme = 'light';
    toggleButton.textContent = '🌙 Mode Sombre';
  }
});
