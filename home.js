// Fallback for when the Clipboard API is missing or blocked, such as on insecure origins or in some embedded browsers.
function copyWithTextarea(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithTextarea(text);
  }
}

document.addEventListener('click', async (event) => {
  const button = event.target instanceof Element ? event.target.closest('[data-copy-prompt]') : null;
  if (!button) return;
  const label = button.querySelector('[data-copy-label]');
  const copied = await copyText(button.getAttribute('data-copy-prompt') ?? '');
  if (!label) return;
  label.dataset.originalText ??= label.textContent;
  label.setAttribute('aria-live', 'polite');
  label.textContent = copied
    ? (label.dataset.copiedText ?? 'Copied')
    : (label.dataset.failedText ?? 'Copy failed');
  clearTimeout(button.copyTimer);
  button.copyTimer = setTimeout(() => {
    label.textContent = label.dataset.originalText;
  }, copied ? 1600 : 4000);
});
