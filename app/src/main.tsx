import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';

import { EntryApp } from '#src/entry-app';

// This import is a temporal polyfill so expected for the import here
// oxlint-disable-next-line import/no-unassigned-import
import 'temporal-polyfill/full/global';

const rootElement = document.querySelector('#root');

if (rootElement === null) {
  throw new Error("Root element is missing. Can't mount application");
}

createRoot(rootElement).render(
  <StrictMode>
    <EntryApp />
  </StrictMode>,
);
