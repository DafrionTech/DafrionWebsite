'use strict';

const copyStatus = document.getElementById('copy-status');
if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
  document.querySelectorAll('.copy-code').forEach(button => {
    button.hidden = false;
    let resetTimer;
    button.addEventListener('click', async () => {
      const code = document.getElementById(button.dataset.code);
      if (!code) return;
      clearTimeout(resetTimer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        copyStatus.textContent = 'Code copied to clipboard.';
      } catch {
        button.textContent = 'Copy unavailable';
        copyStatus.textContent = 'Could not copy automatically. Select the code and copy it manually.';
      }
      resetTimer = setTimeout(() => { button.textContent = 'Copy code'; }, 2500);
    });
  });
}
