import './assets/css/index.css';
import './app/layout.css';

import ServiceWorker from './services/service-worker';
import { userContext } from './contexts/user-context';
import { AppRouter } from './app-router';
import { useContext, useEffect } from 'react';
import { apiFetch } from './services/api-fetch';
import { pageLoaderGContext } from './contexts/pageloader-g-context';
import AXPageLoader from './ax-reusable-components/ax-page-loader/ax-page-loader';
import Login from './components/login/login';

export function App() {
  const { isLoadingG } = useContext(pageLoaderGContext)

  return (
    <>
      <ServiceWorker />
      {isLoadingG ? <AXPageLoader/> : null}
      <div className="ax-app-layout">
        <AppRouter />
      </div>
    </>
  );
}

export default App;
