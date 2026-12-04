import { App } from './App.js';

const root = document.getElementById('app');
if (root) {
  root.innerHTML = '<div class="loading">Загрузка погоды…</div>';
  App().then((html) => {
    root.innerHTML = html;
  });
}