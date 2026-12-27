import React, { lazy, Suspense } from 'react';
import { TerminalPortfolio } from './components/TerminalPortfolio';

const ClassicPortfolio = lazy(() => import('./ClassicPortfolio'));

export function App() {
  if (new URLSearchParams(window.location.search).get('view') === 'classic') {
    return <Suspense fallback={<div style={{padding:24}}>Loading classic portfolio…</div>}><ClassicPortfolio /></Suspense>;
  }
  return <TerminalPortfolio />;
}

export default App;
