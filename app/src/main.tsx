import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';

import { EntryApp } from '#src/entry-app';

const rootElement = document.querySelector('#root');

if (rootElement === null) {
  throw new Error("Root element is missing. Can't mount application");
}

createRoot(rootElement).render(
  <StrictMode>
    <EntryApp />
  </StrictMode>,
);
