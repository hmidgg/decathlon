import * as React from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import { App } from './app';
import { enableMocking } from './testing/mocks';

const root = document.getElementById('root');
if (!root) throw new Error('No root element found');

// Render even when the mock worker cannot start (private browsing, no
// service workers): the build also ships the product data as static JSON.
enableMocking()
  .catch(() => undefined)
  .finally(() => {
    createRoot(root).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
  });
