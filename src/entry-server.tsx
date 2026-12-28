import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Рендер страницы в HTML на этапе сборки (статическая генерация). */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
