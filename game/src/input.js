// Input: keyboard shortcuts that work alongside the text field. Typing and
// Enter live on the input element itself (see render.js); this module adds
// the global keys: H for a hint, R to restart from the end screen.

export function bindGlobalKeys({ onHint, onRestart }) {
  window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'h' && !event.metaKey && !event.ctrlKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT') onHint();
    }
    if (event.key.toLowerCase() === 'r' && !event.metaKey && !event.ctrlKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT') onRestart();
    }
  });
}
