import { startTransition, StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

// Шрифты подключаются локально (без запросов к Google Fonts):
// быстрее, стабильнее в России и без передачи данных третьим лицам.
import './styles/fonts.css';
import './styles/index.css';

import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Не найден элемент #root');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// В продакшене HTML уже отрендерен при сборке (scripts/prerender.mjs) —
// React «оживляет» готовую разметку. В режиме разработки рендерим с нуля.
// startTransition разбивает «оживление» на короткие задачи: страница не замирает
// на слабых телефонах, и нажатия обрабатываются сразу.
if (root.hasChildNodes()) startTransition(() => void hydrateRoot(root, app));
else createRoot(root).render(app);
