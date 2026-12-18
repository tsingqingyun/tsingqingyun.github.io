const themePicker = document.querySelector('.theme-picker');
const root = document.documentElement;
const themeKey = 'jingchen-homepage-theme';

themePicker.querySelectorAll('input').forEach((option) => {
  option.checked = option.value === (root.dataset.theme || 'system');
});
themePicker.addEventListener('change', (event) => {
  const theme = event.target.value;
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
  // Keep switching available even when browser storage is blocked.
  try {
    if (theme === 'system') localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, theme);
  } catch {}
});
themePicker.hidden = false;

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
