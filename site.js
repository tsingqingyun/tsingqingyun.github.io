document.querySelectorAll('.paper-toggle').forEach((button) => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));

  button.hidden = false;
  button.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  });
});

if (navigator.clipboard) {
  document.querySelectorAll('.citation').forEach((citation) => {
    const button = citation.querySelector('.copy-button');
    const code = citation.querySelector('code');
    const status = citation.querySelector('.copy-status');

    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = 'Copied.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Citation selected. Copy it with your keyboard.';
      }
    });
  });
}
