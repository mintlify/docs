document.addEventListener('click', async (event) => {
  const button = event.target instanceof Element ? event.target.closest('[data-copy-prompt]') : null;
  if (!button) return;
  const label = button.querySelector('[data-copy-label]');
  try {
    await navigator.clipboard.writeText(button.getAttribute('data-copy-prompt') ?? '');
  } catch {
    return;
  }
  if (!label) return;
  label.textContent = 'Copied';
  clearTimeout(button.copyTimer);
  button.copyTimer = setTimeout(() => {
    label.textContent = 'Copy prompt';
  }, 1600);
});
