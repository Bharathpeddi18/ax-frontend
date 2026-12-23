import './assets/css/index.css';
import './pages/layout.css';

import ServiceWorker from './services/service-worker';
import { AppRouter } from './app-router';
import { useContext } from 'react';
import { pageLoaderGContext } from './contexts/pageloader-g-context';
import AXPageLoader from './reusables/ax-page-loader/ax-page-loader';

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
