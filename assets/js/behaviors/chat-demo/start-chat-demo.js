import { showStep } from './show-step.js';

export function startChatDemo() {
  document.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => showStep(button.dataset.step));
  });
}
